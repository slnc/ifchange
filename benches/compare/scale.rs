use crate::{args, run, summarize};
use std::error::Error;
use std::fs::{self, File};
use std::path::Path;
use std::process::{Command, Stdio};

const RUNS: usize = 5;

struct Repo {
    name: &'static str,
    url: &'static str,
    head: &'static str,
    bases: [(&'static str, &'static str); 2],
}

const REPOS: [Repo; 2] = [
    Repo {
        name: "linux",
        url: "https://github.com/torvalds/linux.git",
        head: "60033c8dd82da88b3dc7bfdd0895dfcea7017078",
        bases: [
            ("v7.4", "87b69755cfd30f028f8f8822a7f1ea88036f7d88"),
            ("v6.0", "4fe89d07dcc2804c8b562f6c7896a45643d34b2f"),
        ],
    },
    Repo {
        name: "chromium",
        url: "https://github.com/chromium/chromium.git",
        head: "c4d452e300eab942b2fb74658094ac803d8f8e7a",
        bases: [
            (
                "1,000 commits earlier",
                "fde27f9ee88a75cfe9355d2ca9509426f0e29308",
            ),
            (
                "10,000 commits earlier",
                "b981caa5c6074261f3f1a205d864521853813c2b",
            ),
        ],
    },
];

fn git(dir: &Path, args: &[&str]) -> Command {
    let mut command = Command::new("git");
    command
        .arg("-C")
        .arg(dir)
        .args(args)
        .env("GIT_CONFIG_GLOBAL", "/dev/null")
        .env("GIT_CONFIG_NOSYSTEM", "1");
    command
}

fn check(command: &mut Command) -> Result<(), Box<dyn Error>> {
    let status = command.status()?;
    if !status.success() {
        return Err(format!("{command:?}: {status}").into());
    }
    Ok(())
}

fn fetch(repo: &Repo, dir: &Path) -> Result<(), Box<dyn Error>> {
    fs::create_dir_all(dir)?;
    check(&mut git(dir, &["init", "--quiet"]))?;
    for commit in [repo.head, repo.bases[0].1, repo.bases[1].1] {
        let is_present = git(dir, &["cat-file", "-e", commit])
            .stderr(Stdio::null())
            .status()?
            .success();
        if !is_present {
            check(&mut git(dir, &["fetch", "--depth", "1", repo.url, commit]))?;
        }
    }
    check(&mut git(
        dir,
        &["checkout", "--force", "--quiet", "--detach", repo.head],
    ))
}

fn write_diff(dir: &Path, base: &str, head: &str, diff: &Path) -> Result<(), Box<dyn Error>> {
    let partial = diff.with_extension("partial");
    check(git(dir, &["diff", "--no-ext-diff", base, head]).stdout(File::create(&partial)?))?;
    Ok(fs::rename(partial, diff)?)
}

fn report<const N: usize>(
    name: &str,
    binary: &Path,
    arguments: [&str; N],
    dir: &Path,
) -> Result<(), Box<dyn Error>> {
    let arguments = args(arguments);
    let samples = (0..RUNS)
        .map(|_| run(binary, &arguments, dir, false, &[0, 1]))
        .collect::<Result<Vec<_>, _>>()?;
    let summary = summarize(&samples);
    println!(
        "| {name} | {:.2} s | {:.0} MB |",
        summary.seconds, summary.megabytes
    );
    Ok(())
}

pub fn measure(binary: &Path, corpus: &Path) -> Result<(), Box<dyn Error>> {
    fs::create_dir_all(corpus)?;
    let corpus = fs::canonicalize(corpus)?;
    let all_threads = std::thread::available_parallelism()?.get();

    println!("| Input | Time | Peak memory |\n|---|--:|--:|");
    for repo in &REPOS {
        let Repo { name, head, .. } = repo;
        let dir = corpus.join(format!("ifchange-scale-{name}"));
        fetch(repo, &dir)?;
        for jobs in [1, 8, all_threads] {
            let row = format!("Scan {name}, {jobs} threads");
            report(&row, binary, ["--no-lint", "-j", &jobs.to_string()], &dir)?;
        }
        for (label, base) in repo.bases {
            let diff = corpus.join(format!("{name}-{}-{}.diff", &base[..12], &head[..12]));
            if !diff.exists() {
                write_diff(&dir, base, head, &diff)?;
            }
            let megabytes = diff.metadata()?.len() as f64 / 1e6;
            let row = format!("Lint {name} since {label}, {megabytes:.0} MB diff");
            let diff = diff.to_str().ok_or("the directory is not valid UTF-8")?;
            report(&row, binary, ["--no-scan", diff], &dir)?;
        }
    }
    Ok(())
}
