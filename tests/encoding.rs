mod common;

use common::*;
use rstest::rstest;
use std::fs;
use std::process::Command;
use tempfile::TempDir;

const SOURCE: &[u8] = b"# caf\xe9\n# LINT.IfChange\nA = 1\n# LINT.ThenChange(\"b.py\")\n";
const SOURCE_DIFF: &[u8] =
    b"--- a/a.py\n+++ b/a.py\n@@ -1,3 +1,3 @@\n-# th\xe9\n+# caf\xe9\n # LINT.IfChange\n-A = 0\n+A = 1\n";
const TARGET_DIFF: &[u8] = b"--- a/b.py\n+++ b/b.py\n@@ -1 +1 @@\n-B = 0\n+B = 1\n";

#[rstest]
#[case::target_changed(&[SOURCE_DIFF, TARGET_DIFF], 0, "")]
#[case::target_unchanged(&[SOURCE_DIFF], 1, "target file unchanged")]
fn lint_enforces_guards_in_latin1_files(
    #[case] diff: &[&[u8]],
    #[case] want_code: i32,
    #[case] want_error: &str,
    #[values(true, false)] from_stdin: bool,
) {
    let dir = TempDir::new().unwrap();
    write_files(dir.path(), &[(".git/HEAD", ""), ("b.py", "B = 1\n")]);
    fs::write(dir.path().join("a.py"), SOURCE).unwrap();
    let diff_path = dir.path().join("p.diff");
    fs::write(&diff_path, diff.concat()).unwrap();
    let mut command = Command::new(binary_path());
    command.arg("--no-scan").current_dir(dir.path());
    if from_stdin {
        command.stdin(fs::File::open(&diff_path).unwrap());
    } else {
        command.arg(&diff_path);
    }
    let output = command.output().unwrap();
    let stderr = String::from_utf8_lossy(&output.stderr);
    assert_eq!(output.status.code(), Some(want_code), "stderr: {stderr}");
    assert!(stderr.contains(want_error), "stderr: {stderr}");
}

#[rstest]
#[case::binary(b"\x89PNG\0")]
#[case::latin1(b"# caf\xe9\n")]
fn lint_accepts_unchanged_targets_of_guards_that_are_not_triggered(#[case] target: &[u8]) {
    let dir = TempDir::new().unwrap();
    let source = "x = 1\n# LINT.IfChange\nA = 1\n# LINT.ThenChange(\"target\")\n";
    write_files(dir.path(), &[(".git/HEAD", ""), ("a.py", source)]);
    fs::write(dir.path().join("target"), target).unwrap();
    let diff = make_diff_relative(&[("a.py", "@@ -1 +1 @@\n-x = 0\n+x = 1")]);
    let (code, _, stderr) = run_lint_in(dir.path(), &diff, &[]);
    assert_eq!(code, 0, "stderr: {stderr}");
}

#[rstest]
#[case::latin1(b"# caf\xe9\n# LINT.IfChange\n", 1)]
#[case::binary(b"\x7fELF\0\xff\n# LINT.IfChange\n", 0)]
fn scan_checks_latin1_files_and_skips_binaries(#[case] content: &[u8], #[case] want_code: i32) {
    let dir = TempDir::new().unwrap();
    fs::write(dir.path().join("a.py"), content).unwrap();
    let (code, _, stderr) = run_scan_in_repo(dir.path(), &["--no-lint"]);
    assert_eq!(code, want_code, "stderr: {stderr}");
}

#[rstest]
#[case::raw(b"+++ b/caf\xe9.py")]
#[case::quoted(b"+++ \"b/caf\\351.py\"")]
fn lint_reports_file_names_it_cannot_decode(#[case] header: &[u8]) {
    let dir = TempDir::new().unwrap();
    let diff = [b"--- a/x.py\n", header, b"\n@@ -1 +1 @@\n-A = 0\n+A = 1\n"].concat();
    let (code, _, stderr) = run_lint_in(dir.path(), diff, &[]);
    assert_eq!(code, 1, "stderr: {stderr}");
    assert!(stderr.contains("not valid UTF-8"), "stderr: {stderr}");
}
