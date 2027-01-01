#![cfg(unix)]

mod common;

use common::*;
use rstest::rstest;
use std::os::unix::fs::symlink;
use tempfile::TempDir;

#[rstest]
#[case::file("/app/plugins/v.py", "app/android/plugins/v.py", None)]
#[case::label("/app/plugins/v.py#v", "app/android/plugins/v.py", None)]
#[case::directory("/app/plugins/", "app/android/plugins/v.py", None)]
#[case::link_to_file("/v.py", "app/android/plugins/v.py", None)]
#[case::other_label(
    "/app/plugins/v.py#w",
    "app/android/plugins/v.py",
    Some("v.py#w:5 unchanged")
)]
#[case::directory_listed_under_the_link("/app/plugins/", "app/plugins/old.py", None)]
#[case::backslash_in_name("/backslash.py", "p/q.py", Some("target file unchanged"))]
#[case::outside_the_repo("/outside.py", "other.py", Some("outside.py"))]
#[case::link_to_the_repo_root("/root/", "other.py", Some("no file in target directory changed"))]
#[case::unchanged("/app/plugins/v.py", "other.py", Some("target file unchanged"))]
#[case::unchanged_directory(
    "/app/plugins/",
    "other.py",
    Some("no file in target directory changed")
)]
fn targets_behind_links(
    #[case] target: &str,
    #[case] changed: &str,
    #[case] want_error: Option<&str>,
) {
    let dir = TempDir::new().unwrap();
    let source = format!("# LINT.IfChange\nA = 1\n# LINT.ThenChange({target})\n");
    let labels =
        "# LINT.Label(v)\nV = 1\n# LINT.EndLabel\n# LINT.Label(w)\nW = 1\n# LINT.EndLabel\n";
    write_files(
        dir.path(),
        &[
            ("a.py", &source),
            ("app/android/plugins/v.py", labels),
            ("other.py", labels),
            (r"p\q.py", labels),
            ("p/q.py", labels),
            ("app/android/plugins/old.py", ""),
        ],
    );
    symlink("android/plugins", dir.path().join("app/plugins")).unwrap();
    symlink("app/plugins/v.py", dir.path().join("v.py")).unwrap();
    symlink(r"p\q.py", dir.path().join("backslash.py")).unwrap();
    symlink(".", dir.path().join("root")).unwrap();
    symlink("/etc/hostname", dir.path().join("outside.py")).unwrap();
    let hunk = "@@ -2 +2 @@\n-X = 0\n+X = 1";
    let diff = make_diff_relative(&[("a.py", hunk), (changed, hunk)]);
    let (code, _, stderr) = run_lint_in_repo(dir.path(), &diff, &["--no-scan"]);
    assert_eq!(code, i32::from(want_error.is_some()), "stderr: {stderr}");
    assert!(
        stderr.contains(want_error.unwrap_or("")),
        "stderr: {stderr}"
    );
}
