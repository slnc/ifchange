//! Usage: compare BASE HEAD
//!        compare --scale BINARY DIR

mod limits;
mod scale;

use limits::{problems, summarize, Comparison, Sample};
use std::collections::HashMap;
use std::error::Error;
use std::fmt::Write as _;
use std::fs::{self, File, OpenOptions};
use std::io::{self, BufWriter, Write as _};
use std::path::{Path, PathBuf};
use std::process::{Child, Command, ExitCode, Stdio};
use std::time::{Duration, Instant};

const MIN_RUNS: usize = 7;
const MAX_RUNS: usize = 40;
const TIME_PER_CASE: Duration = Duration::from_secs(3);
const CODE: &str = "value = 'some ordinary source code'\n";
const DIFF: &str = "p.diff";

type Args = Vec<String>;

struct Case {
    name: &'static str,
    write_input: fn(&Path) -> io::Result<Args>,
    expected_output: &'static str,
    half_size_case: Option<&'static str>,
}

const CASES: [Case; 9] = [
    Case {
        name: "scan_20k_files",
        write_input: scan_files,
        expected_output: "20000 files walked (200 with directives)",
        half_size_case: None,
    },
    Case {
        name: "scan_256mb_j1",
        write_input: |repo| scan_large(repo, 1),
        expected_output: "8 files walked (1 with",
        half_size_case: None,
    },
    Case {
        name: "scan_256mb_j8",
        write_input: |repo| scan_large(repo, 8),
        expected_output: "8 files walked (1 with",
        half_size_case: None,
    },
    Case {
        name: "scan_registry_5000",
        write_input: |repo| scan_registry(repo, 5_000),
        expected_output:
            "5001 files walked (5001 with directives), 5000 directive pairs, 5000 labels",
        half_size_case: None,
    },
    Case {
        name: "scan_registry_10000",
        write_input: |repo| scan_registry(repo, 10_000),
        expected_output:
            "10001 files walked (10001 with directives), 10000 directive pairs, 10000 labels",
        half_size_case: Some("scan_registry_5000"),
    },
    Case {
        name: "lint_2k_pairs",
        write_input: lint_pairs,
        expected_output: "2200 files checked, 2000 pairs",
        half_size_case: None,
    },
    Case {
        name: "lint_400k_removals",
        write_input: lint_removals,
        expected_output: "1 file checked, 1 pair",
        half_size_case: None,
    },
    Case {
        name: "lint_registry_2000",
        write_input: |repo| lint_registry(repo, 2_000),
        expected_output: "2000 pairs",
        half_size_case: None,
    },
    Case {
        name: "lint_registry_4000",
        write_input: |repo| lint_registry(repo, 4_000),
        expected_output: "4000 pairs",
        half_size_case: Some("lint_registry_2000"),
    },
];

fn args<const N: usize>(args: [&str; N]) -> Args {
    args.map(String::from).to_vec()
}

fn guarded(target: &str) -> String {
    format!("# LINT.IfChange\nv = 1\n# LINT.ThenChange({target})\n")
}

fn registry(size: usize) -> String {
    (0..size).fold(String::new(), |mut text, i| {
        let _ = write!(text, "# LINT.Label(l{i})\nv{i} = 1\n# LINT.EndLabel\n");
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
            text += &guarded("/d1/f1.py");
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
            file.write_all(guarded("/f1.py").as_bytes())?;
        }
    }
    Ok(args(["--no-lint", "-j", &jobs.to_string()]))
}

fn registry_files(size: usize) -> impl Iterator<Item = (String, String)> {
    let users = (0..size).map(|i| (format!("s{i}.py"), guarded(&format!("/registry.py#l{i}"))));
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
        let guard = guarded(&format!("/targets/t{}.py#l{}", i % 200, i % 10));
        (format!("src/s{i}.py"), CODE.repeat(40) + &guard)
    });
    let mut diff = create(&repo.join(DIFF))?;
    for (path, text) in targets.chain(sources) {
        write(&repo.join(&path), &text)?;
        diff.write_all(diff_changing_values(&path, &text).as_bytes())?;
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

#[cfg(unix)]
fn wait(child: &Child) -> io::Result<(std::process::ExitStatus, f64)> {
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
        usage.ru_maxrss as f64 / units_per_megabyte,
    ))
}

#[cfg(not(unix))]
fn wait(_: &Child) -> io::Result<(std::process::ExitStatus, f64)> {
    Err(io::Error::other("measuring memory needs Linux or macOS"))
}

fn run(
    binary: &Path,
    args: &Args,
    repo: &Path,
    exit_codes: &[i32],
) -> Result<Sample, Box<dyn Error>> {
    let start = Instant::now();
    let child = Command::new(binary)
        .args(args)
        .current_dir(repo)
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .spawn()?;
    let (status, megabytes) = wait(&child)?;
    let seconds = start.elapsed().as_secs_f64();
    if !status.code().is_some_and(|code| exit_codes.contains(&code)) {
        return Err(format!("{} {}: {status}", binary.display(), args.join(" ")).into());
    }
    Ok(Sample { seconds, megabytes })
}

fn measure(case: &Case, base: &Path, head: &Path) -> Result<(Sample, Sample), Box<dyn Error>> {
    let repo = tempfile::tempdir()?;
    let repo = repo.path();
    fs::create_dir(repo.join(".git"))?;
    let args = (case.write_input)(repo)?;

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
            bases.push(run(base, &args, repo, &[0])?);
            heads.push(run(head, &args, repo, &[0])?);
        } else {
            heads.push(run(head, &args, repo, &[0])?);
            bases.push(run(base, &args, repo, &[0])?);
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
    let args: Vec<PathBuf> = std::env::args_os()
        .skip(1)
        .filter(|arg| arg != "--bench")
        .map(PathBuf::from)
        .collect();
    let (base, head) = match args.as_slice() {
        [flag, binary, corpus] if flag.as_os_str() == "--scale" => {
            scale::measure(&fs::canonicalize(binary)?, corpus)?;
            return Ok(ExitCode::SUCCESS);
        }
        [base, head] => (fs::canonicalize(base)?, fs::canonicalize(head)?),
        _ => return Err("usage: compare BASE HEAD | --scale BINARY DIR".into()),
    };

    let mut head_seconds = HashMap::new();
    let mut failed = false;
    let mut report = String::from(
        "| Case | Base (ms) | Head (ms) | Ratio | Base (MB) | Head (MB) | Time for 2x input | |\n\
         |---|--:|--:|--:|--:|--:|--:|---|\n",
    );
    for case in &CASES {
        let (base, head) = measure(case, &base, &head)?;
        head_seconds.insert(case.name, head.seconds);
        let growth = case
            .half_size_case
            .map(|half| head.seconds / head_seconds[half]);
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
