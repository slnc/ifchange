mod common;

use common::*;
use rstest::rstest;
use std::fs;
use tempfile::TempDir;

const ICON_DIFF: &str = "diff --git a/icons/a.png b/icons/a.png\nindex 20b5be9..88f3700 100644\nBinary files a/icons/a.png and b/icons/a.png differ\n";
const ICON_PATCH: &str = "diff --git a/icons/a.png b/icons/a.png\nindex 20b5be9..88f3700 100644\nGIT binary patch\nliteral 3\nKcmYdfNCp4_i2%g_\n\n";

#[rstest]
#[case::file("icons/a.png", ICON_DIFF, None)]
#[case::file_in_binary_patch("icons/a.png", ICON_PATCH, None)]
#[case::directory("icons/", ICON_DIFF, None)]
#[case::unchanged("icons/a.png", "", Some("target file unchanged"))]
#[case::other_file("icons/b.png", ICON_DIFF, Some("target file unchanged"))]
#[case::label("icons/a.png#x", ICON_DIFF, Some("git treats the target as binary"))]
fn binary_targets(
    #[case] target: &str,
    #[case] binary_diff: &str,
    #[case] want_error: Option<&str>,
    #[values(true, false)] binary_first: bool,
) {
    let dir = TempDir::new().unwrap();
    let source = format!("# LINT.IfChange\nA = 1\n# LINT.ThenChange({target})\n");
    let icon: &[u8] = b"\x89PNG\0";
    write_files(dir.path(), &[("a.py", &source), ("icons/b.png", "")]);
    fs::write(dir.path().join("icons/a.png"), icon).unwrap();
    let source_diff =
        "diff --git a/a.py b/a.py\n--- a/a.py\n+++ b/a.py\n@@ -2 +2 @@\n-A = 0\n+A = 1\n";
    let diff = if binary_first {
        format!("{binary_diff}{source_diff}")
    } else {
        format!("{source_diff}{binary_diff}")
    };
    let (code, _, stderr) = run_lint_in_repo(dir.path(), &diff, &[]);
    assert_eq!(code, i32::from(want_error.is_some()), "stderr: {stderr}");
    assert!(
        stderr.contains(want_error.unwrap_or("")),
        "stderr: {stderr}"
    );
}

#[test]
fn changed_binary_files_are_not_opened() {
    let dir = TempDir::new().unwrap();
    write_files(dir.path(), &[("a.py", "# LINT.IfChange\n")]);
    let diff = "diff --git a/a.py b/a.py\nindex 20b5be9..88f3700 100644\nBinary files a/a.py and b/a.py differ\n";
    let (code, _, stderr) = run_lint_in_repo(dir.path(), diff, &["--no-scan"]);
    assert_eq!(code, 0, "stderr: {stderr}");
}
