//! Usage: compare BASE HEAD [CASE...]
//!        compare --scale BINARY DIR

mod limits;
mod scale;

use limits::{problems, summarize, Comparison, Sample};
use std::collections::HashMap;
use std::error::Error;
use std::fmt::Write as _;
use std::fs::{self, File, OpenOptions};
use std::io::{self, BufWriter, Write as _};
use std::path::Path;
use std::process::{Child, Command, ExitCode, ExitStatus, Stdio};
use std::time::{Duration, Instant};

const MIN_RUNS: usize = 7;
const MAX_RUNS: usize = 40;
const TIME_PER_CASE: Duration = Duration::from_secs(3);
const CODE: &str = "value = 'some ordinary source code'\n";
const DIFF: &str = "p.diff";
const HASH_COMMENT_TYPES: [&str; 7] = ["bzl", "py", "rb", "sh", "toml", "yaml", "yml"];
const SLASH_COMMENT_TYPES: [&str; 14] = [
    "c", "cjs", "cpp", "go", "java", "js", "kt", "mts", "php", "rs", "scala", "swift", "ts", "tsx",
];

type Args = Vec<String>;

struct Case {
    name: &'static str,
    write_input: fn(&Path) -> io::Result<Args>,
    expected_output: &'static str,
    half_size_case: Option<&'static str>,
    cold_cache: bool,
}

const CASES: [Case; 12] = [
    Case {
        name: "scan_20k_files",
        write_input: scan_files,
        expected_output: "20000 files walked (200 with directives)",
        half_size_case: None,
        cold_cache: false,
    },
    Case {
        name: "scan_20k_files_cold",
        write_input: scan_files,
        expected_output: "20000 files walked (200 with directives)",
        half_size_case: None,
        cold_cache: true,
    },
    Case {
        name: "scan_256mb_j1",
        write_input: |repo| scan_large(repo, 1),
        expected_output: "8 files walked (1 with",
        half_size_case: None,
        cold_cache: false,
    },
    Case {
        name: "scan_256mb_j8",
        write_input: |repo| scan_large(repo, 8),
        expected_output: "8 files walked (1 with",
        half_size_case: None,
        cold_cache: false,
    },
    Case {
        name: "scan_registry_5000",
        write_input: |repo| scan_registry(repo, 5_000),
        expected_output:
            "5001 files walked (5001 with directives), 5000 directive pairs, 5000 labels",
        half_size_case: None,
        cold_cache: false,
    },
    Case {
        name: "scan_registry_10000",
        write_input: |repo| scan_registry(repo, 10_000),
        expected_output:
            "10001 files walked (10001 with directives), 10000 directive pairs, 10000 labels",
        half_size_case: Some("scan_registry_5000"),
        cold_cache: false,
    },
    Case {
        name: "lint_2k_pairs",
        write_input: lint_pairs,
        expected_output: "2200 files checked, 2000 pairs",
        half_size_case: None,
        cold_cache: false,
    },
    Case {
        name: "lint_2k_pairs_cold",
        write_input: lint_pairs,
        expected_output: "2200 files checked, 2000 pairs",
        half_size_case: None,
        cold_cache: true,
    },
    Case {
        name: "lint_5k_mixed",
        write_input: lint_mixed,
        expected_output: "5000 files checked, 5000 pairs",
        half_size_case: None,
        cold_cache: false,
    },
    Case {
        name: "lint_400k_removals",
        write_input: lint_removals,
        expected_output: "1 file checked, 1 pair",
        half_size_case: None,
        cold_cache: false,
    },
    Case {
        name: "lint_registry_2000",
        write_input: |repo| lint_registry(repo, 2_000),
        expected_output: "2000 pairs",
        half_size_case: None,
        cold_cache: false,
    },
    Case {
        name: "lint_registry_4000",
        write_input: |repo| lint_registry(repo, 4_000),
        expected_output: "4000 pairs",
        half_size_case: Some("lint_registry_2000"),
        cold_cache: false,
    },
];

fn args<const N: usize>(args: [&str; N]) -> Args {
    args.map(String::from).to_vec()
}

fn guarded(target: &str) -> String {
    format!("# LINT.IfChange\nv = 1\n# LINT.ThenChange('{target}')\n")
}

fn registry(size: usize) -> String {
    (0..size).fold(String::new(), |mut text, i| {
        let _ = write!(text, "# LINT.Label('l{i}')\nv{i} = 1\n# LINT.EndLabel\n");
        text
    })
}

fn diff_changing_values(path: &str, text: &str) -> String {
    let mut diff = format!("--- a/{path}\n+++ b/{path}\n");
    for (line, number) in text.lines().zip(1..) {
        if line.starts_with('v') && line.ends_with("= 1") {
            let _ = write!(diff, "@@ -{number} +{number} @@\n-{line}0\n+{line}\n");
        }
    }
    diff
}

fn create(path: &Path) -> io::Result<BufWriter<File>> {
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent)?;
    }
    File::create(path).map(BufWriter::new)
}

fn write(path: &Path, text: &str) -> io::Result<()> {
    create(path)?.write_all(text.as_bytes())
}

fn scan_files(repo: &Path) -> io::Result<Args> {
    for i in 0..20_000 {
        let mut text = CODE.repeat(10);
        if i % 100 == 0 {
            text += &guarded("../d1/f1.py");
        }
        write(&repo.join(format!("d{}/f{i}.py", i % 200)), &text)?;
    }
    Ok(args(["--no-lint"]))
}

fn scan_large(repo: &Path, jobs: usize) -> io::Result<Args> {
    let megabyte = CODE.repeat((1 << 20) / CODE.len());
    for i in 0..8 {
        let mut file = create(&repo.join(format!("f{i}.py")))?;
        for _ in 0..32 {
            file.write_all(megabyte.as_bytes())?;
        }
        if i == 0 {
            file.write_all(guarded("f1.py").as_bytes())?;
        }
    }
    Ok(args(["--no-lint", "-j", &jobs.to_string()]))
}

fn registry_files(size: usize) -> impl Iterator<Item = (String, String)> {
    let users = (0..size).map(|i| (format!("s{i}.py"), guarded(&format!("registry.py#l{i}"))));
    std::iter::once(("registry.py".into(), registry(size))).chain(users)
}

fn scan_registry(repo: &Path, size: usize) -> io::Result<Args> {
    for (path, text) in registry_files(size) {
        write(&repo.join(path), &text)?;
    }
    Ok(args(["--no-lint"]))
}

fn lint_registry(repo: &Path, size: usize) -> io::Result<Args> {
    scan_registry(repo, size)?;
    let mut diff = create(&repo.join(DIFF))?;
    for (path, text) in registry_files(size) {
        diff.write_all(diff_changing_values(&path, &text).as_bytes())?;
    }
    Ok(args(["--no-scan", DIFF]))
}

fn lint_pairs(repo: &Path) -> io::Result<Args> {
    let targets = (0..200).map(|i| (format!("targets/t{i}.py"), registry(10)));
    let sources = (0..2000).map(|i| {
        let guard = guarded(&format!("../targets/t{}.py#l{}", i % 200, i % 10));
        (format!("src/s{i}.py"), CODE.repeat(40) + &guard)
    });
    let mut diff = create(&repo.join(DIFF))?;
    for (path, text) in targets.chain(sources) {
        write(&repo.join(&path), &text)?;
        diff.write_all(diff_changing_values(&path, &text).as_bytes())?;
    }
    Ok(args(["--no-scan", DIFF]))
}

fn lint_mixed(repo: &Path) -> io::Result<Args> {
    let hash = HASH_COMMENT_TYPES.map(|extension| (extension, "#", "# words\n".repeat(100)));
    let slash = SLASH_COMMENT_TYPES.map(|extension| {
        let comments = "// words\n".repeat(50) + "/*\n" + &" * words\n".repeat(48) + " */\n";
        (extension, "//", comments)
    });
    let types = [hash.as_slice(), &slash].concat();
    let count = 5000;
    let path = |i: usize| format!("f{i}.{}", types[i % types.len()].0);
    let mut diff = create(&repo.join(DIFF))?;
    for i in 0..count {
        let (_, comment, comments) = &types[i % types.len()];
        let target = path((i + 1) % count);
        let text = format!(
            "{comment} LINT.IfChange\n{comments}v = 1\n{comment} LINT.ThenChange('{target}')\n"
        );
        write(&repo.join(path(i)), &text)?;
        diff.write_all(diff_changing_values(&path(i), &text).as_bytes())?;
    }
    Ok(args(["--no-scan", DIFF]))
}

fn lint_removals(repo: &Path) -> io::Result<Args> {
    write(&repo.join("f.py"), &guarded("f.py"))?;
    let lines = 400_000;
    let mut diff = create(&repo.join(DIFF))?;
    write!(diff, "--- a/f.py\n+++ b/f.py\n@@ -2,{lines} +2,0 @@\n")?;
    for _ in 0..lines {
        write!(diff, "-{CODE}")?;
    }
    Ok(args(["--no-scan", DIFF]))
}

struct Usage {
    megabytes: f64,
    disk_reads: u64,
}

#[cfg(unix)]
fn wait(child: &Child) -> io::Result<(ExitStatus, Usage)> {
    use std::os::unix::process::ExitStatusExt;

    let mut status = 0;
    let mut usage = std::mem::MaybeUninit::<libc::rusage>::zeroed();
    // SAFETY: both pointers are valid for writes, and zeroes are a valid rusage.
    let (pid, usage) = unsafe {
        let pid = libc::wait4(child.id() as i32, &mut status, 0, usage.as_mut_ptr());
        (pid, usage.assume_init())
    };
    if pid == -1 {
        return Err(io::Error::last_os_error());
    }
    let units_per_megabyte = if cfg!(target_os = "macos") {
        1024.0 * 1024.0
    } else {
        1024.0
    };
    Ok((
        ExitStatusExt::from_raw(status),
        Usage {
            megabytes: usage.ru_maxrss as f64 / units_per_megabyte,
            disk_reads: usage.ru_inblock as u64,
        },
    ))
}

#[cfg(not(unix))]
fn wait(_: &Child) -> io::Result<(ExitStatus, Usage)> {
    Err(io::Error::other("measuring memory needs Linux or macOS"))
}

/// Git reads the metadata of every tracked file before a commit hook runs, so only
/// the contents are cold on the first commit of the day.
#[cfg(target_os = "linux")]
fn evict(path: &Path) -> io::Result<()> {
    use std::os::fd::AsRawFd;

    if path.is_dir() {
        return fs::read_dir(path)?.try_for_each(|entry| evict(&entry?.path()));
    }
    let file = File::open(path)?;
    // SAFETY: the descriptor is open until `file` is dropped.
    match unsafe { libc::posix_fadvise(file.as_raw_fd(), 0, 0, libc::POSIX_FADV_DONTNEED) } {
        0 => Ok(()),
        code => Err(io::Error::from_raw_os_error(code)),
    }
}

#[cfg(not(target_os = "linux"))]
fn evict(_: &Path) -> io::Result<()> {
    Err(io::Error::other("emptying the disk cache needs Linux"))
}

/// Only files that are already on the disk can be evicted.
fn flush(path: &Path) -> io::Result<()> {
    let status = Command::new("sync").arg("-f").arg(path).status()?;
    status
        .success()
        .then_some(())
        .ok_or(io::Error::other("sync failed"))
}

fn run(
    binary: &Path,
    args: &Args,
    repo: &Path,
    cold_cache: bool,
    exit_codes: &[i32],
) -> Result<Sample, Box<dyn Error>> {
    if cold_cache {
        evict(repo)?;
        evict(binary)?;
    }
    let start = Instant::now();
    let child = Command::new(binary)
        .args(args)
        .current_dir(repo)
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .spawn()?;
    let (status, usage) = wait(&child)?;
    let seconds = start.elapsed().as_secs_f64();
    if !status.code().is_some_and(|code| exit_codes.contains(&code)) {
        return Err(format!("{} {}: {status}", binary.display(), args.join(" ")).into());
    }
    if cold_cache && usage.disk_reads == 0 {
        return Err(format!("{}: nothing was read from the disk", repo.display()).into());
    }
    Ok(Sample {
        seconds,
        megabytes: usage.megabytes,
    })
}

fn measure(case: &Case, base: &Path, head: &Path) -> Result<(Sample, Sample), Box<dyn Error>> {
    // The system's temporary directory can be in memory, which can't be cold.
    let repo = tempfile::tempdir_in(env!("CARGO_TARGET_TMPDIR"))?;
    let repo = repo.path();
    fs::create_dir(repo.join(".git"))?;
    let args = (case.write_input)(repo)?;
    if case.cold_cache {
        flush(repo)?;
    }

    let check = Command::new(head)
        .args(&args)
        .arg("-v")
        .current_dir(repo)
        .stdin(Stdio::null())
        .output()?;
    let output = String::from_utf8_lossy(&check.stderr);
    if !check.status.success() || !output.contains(case.expected_output) {
        let expected = case.expected_output;
        return Err(format!("{}: expected '{expected}', got:\n{output}", case.name).into());
    }

    let (mut bases, mut heads) = (Vec::new(), Vec::new());
    let start = Instant::now();
    for i in 0..MAX_RUNS {
        if i >= MIN_RUNS && start.elapsed() > TIME_PER_CASE {
            break;
        }
        if i % 2 == 0 {
            bases.push(run(base, &args, repo, case.cold_cache, &[0])?);
            heads.push(run(head, &args, repo, case.cold_cache, &[0])?);
        } else {
            heads.push(run(head, &args, repo, case.cold_cache, &[0])?);
            bases.push(run(base, &args, repo, case.cold_cache, &[0])?);
        }
    }
    Ok((summarize(&bases), summarize(&heads)))
}

fn row(name: &str, comparison: &Comparison, problems: &[&str]) -> String {
    let Comparison { base, head, growth } = comparison;
    format!(
        "| {name} | {:.1} | {:.1} | {:.2} | {:.1} | {:.1} | {} | {} |\n",
        base.seconds * 1e3,
        head.seconds * 1e3,
        head.seconds / base.seconds,
        base.megabytes,
        head.megabytes,
        growth.map_or(String::new(), |growth| format!("{growth:.1}x")),
        if problems.is_empty() {
            "ok".into()
        } else {
            problems.join(", ")
        },
    )
}

fn main() -> Result<ExitCode, Box<dyn Error>> {
    // Cargo adds `--bench`.
    let args: Args = std::env::args()
        .skip(1)
        .filter(|arg| arg != "--bench")
        .collect();
    let (base, head, names) = match args.as_slice() {
        [flag, binary, corpus] if flag == "--scale" => {
            scale::measure(&fs::canonicalize(binary)?, Path::new(corpus))?;
            return Ok(ExitCode::SUCCESS);
        }
        [base, head, names @ ..] => (base, head, names),
        _ => return Err("usage: compare BASE HEAD [CASE...] | --scale BINARY DIR".into()),
    };
    let (base, head) = (fs::canonicalize(base)?, fs::canonicalize(head)?);
    if let Some(name) = names
        .iter()
        .find(|name| CASES.iter().all(|case| case.name != **name))
    {
        return Err(format!("unknown case: {name}").into());
    }

    let mut head_seconds = HashMap::new();
    let mut failed = false;
    let mut report = String::from(
        "| Case | Base (ms) | Head (ms) | Ratio | Base (MB) | Head (MB) | Time for 2x input | |\n\
         |---|--:|--:|--:|--:|--:|--:|---|\n",
    );
    for case in &CASES {
        let selected = names.is_empty() || names.iter().any(|name| name == case.name);
        if !selected || (case.cold_cache && !cfg!(target_os = "linux")) {
            continue;
        }
        let (base, head) = measure(case, &base, &head)?;
        head_seconds.insert(case.name, head.seconds);
        let growth = case
            .half_size_case
            .and_then(|half| Some(head.seconds / head_seconds.get(half)?));
        let comparison = Comparison { base, head, growth };
        let problems = problems(&comparison);
        failed |= !problems.is_empty();
        report += &row(case.name, &comparison, &problems);
    }

    print!("{report}");
    if let Some(summary) = std::env::var_os("GITHUB_STEP_SUMMARY") {
        let mut file = OpenOptions::new().append(true).create(true).open(summary)?;
        file.write_all(report.as_bytes())?;
    }
    Ok(ExitCode::from(u8::from(failed)))
}
