#![cfg(unix)]

mod common;

use common::*;
use rstest::rstest;
use std::os::unix::fs::symlink;
use std::path::PathBuf;
use tempfile::TempDir;

const LABELLED: &str = "# LINT.Label(\"x\")\nV = 1\n# LINT.EndLabel\n";
const ORPHAN: &str = "# LINT.ThenChange(\"orphan\")\n";
const SOURCE: &str = "# LINT.IfChange\nA = 1\n# LINT.ThenChange(\"/link.py#x\")\n";

fn repo_with_link(link_target: &str, content: &str) -> (TempDir, PathBuf) {
    let tmp = TempDir::new().unwrap();
    let repo = tmp.path().join("repo");
    write_files(
        &repo,
        &[(".git/HEAD", ""), ("a.py", SOURCE), (link_target, content)],
    );
    symlink(link_target, repo.join("link.py")).unwrap();
    (tmp, repo)
}

#[rstest]
#[case::outside_repo("../outside.py")]
#[case::inside_repo("linked.py")]
fn lint_does_not_read_through_a_changed_link(#[case] linked: &str) {
    let (_tmp, repo) = repo_with_link(linked, ORPHAN);
    let diff = make_diff_relative(&[("link.py", "@@ -0,0 +1 @@\n+linked")]);
    let (code, _, stderr) = run_lint_in(&repo, &diff, &[]);
    assert_eq!(code, 0, "stderr: {stderr}");
}

#[test]
fn lint_rejects_a_changed_link_as_labelled_target() {
    let (_tmp, repo) = repo_with_link("linked.py", LABELLED);
    let diff = make_diff_relative(&[
        ("a.py", "@@ -2 +2 @@\n-A = 0\n+A = 1"),
        ("link.py", "@@ -1 +1 @@\n-old.py\n+linked.py"),
    ]);
    let (code, _, stderr) = run_lint_in(&repo, &diff, &[]);
    assert_eq!(code, 1, "stderr: {stderr}");
    assert!(stderr.contains("target is a link"), "stderr: {stderr}");
}

#[test]
fn lint_rejects_a_diff_path_outside_the_repo() {
    let (_tmp, repo) = repo_with_link("../outside.py", ORPHAN);
    let diff = make_diff_relative(&[("../outside.py", "@@ -1 +1 @@\n-V = 0\n+V = 1")]);
    let (code, _, stderr) = run_lint_in(&repo, &diff, &[]);
    assert_eq!(code, 1, "stderr: {stderr}");
    assert!(
        stderr.contains("outside the repository"),
        "stderr: {stderr}"
    );
    assert!(!stderr.contains("orphan"), "stderr: {stderr}");
}

#[rstest]
#[case::guard_triggered("@@ -2 +2 @@\n-A = 0\n+A = 1", 1, "target file unchanged")]
#[case::guard_not_triggered("@@ -4 +4 @@\n-B = 0\n+B = 1", 0, "")]
fn lint_treats_a_target_outside_the_repo_as_unchanged(
    #[case] hunk: &str,
    #[case] want_code: i32,
    #[case] want_error: &str,
) {
    let (_tmp, repo) = repo_with_link("../outside.py", ORPHAN);
    write_files(&repo, &[("a.py", &format!("{SOURCE}B = 1\n"))]);
    let (code, _, stderr) = run_lint_in(&repo, make_diff_relative(&[("a.py", hunk)]), &[]);
    assert_eq!(code, want_code, "stderr: {stderr}");
    assert!(stderr.contains(want_error), "stderr: {stderr}");
}

#[rstest]
#[case::outside_repo("../outside.py", 1, "path leads outside the repository")]
#[case::inside_repo("linked.txt", 0, "")]
fn scan_reads_labelled_targets_only_inside_the_repo(
    #[case] linked: &str,
    #[case] want_code: i32,
    #[case] want_error: &str,
) {
    let (_tmp, repo) = repo_with_link(linked, LABELLED);
    let (code, _, stderr) = run_scan_in_repo(&repo, &["--no-lint"]);
    assert_eq!(code, want_code, "stderr: {stderr}");
    assert!(stderr.contains(want_error), "stderr: {stderr}");
}

#[rstest]
#[case::root_outside(".gitignore", "../../rules", ".", 1)]
#[case::parent_of_scan_dir(".gitignore", "../../rules", "sub", 1)]
#[case::nested_outside("sub/.ignore", "../../../rules", ".", 1)]
#[case::nested_device("sub/.gitignore", "/dev/null", ".", 1)]
#[case::nested_inside("sub/.gitignore", "../rules", ".", 0)]
#[case::dangling("sub/.gitignore", "missing", ".", 0)]
fn scan_opens_ignore_files_only_inside_the_repo(
    #[case] link: &str,
    #[case] linked: &str,
    #[case] scan_dir: &str,
    #[case] want_code: i32,
) {
    let tmp = TempDir::new().unwrap();
    let repo = tmp.path().join("nested/repo");
    write_files(
        &repo,
        &[
            (".git/HEAD", ""),
            ("rules", ""),
            ("sub/a.py", ""),
            ("../../rules", ""),
        ],
    );
    symlink(linked, repo.join(link)).unwrap();
    let (code, _, stderr) = run_in(&repo, &["--no-lint", "-s", scan_dir]);
    assert_eq!(code, want_code, "stderr: {stderr}");
    assert_eq!(stderr.contains("ignore: "), want_code == 1, "{stderr}");
}

#[rstest]
#[case::sibling_without_scm(&[], "src", 0)]
#[case::file_without_scm(&[], "src/a.py", 0)]
#[case::nested_repo(&[".git/HEAD", "src/.git/HEAD"], "src", 0)]
#[case::other_repo(&[".git/HEAD", "../other/.git/HEAD"], "../other", 0)]
#[case::link_out_of_the_repo(&[".git/HEAD"], "out", 1)]
fn scan_dir_may_refer_to_the_repo_around_it(
    #[case] markers: &[&str],
    #[case] scan_dir: &str,
    #[case] want_code: i32,
) {
    let tmp = TempDir::new().unwrap();
    let repo = tmp.path().join("repo");
    let source = "# LINT.IfChange\nA = 1\n# LINT.ThenChange(\"../shared/b.py#x\")\n";
    let mut files = vec![
        ("src/a.py", source),
        ("shared/b.py", LABELLED),
        ("../other/b.py", LABELLED),
    ];
    files.extend(markers.iter().map(|marker| (*marker, "")));
    write_files(&repo, &files);
    symlink("../other", repo.join("out")).unwrap();
    let (code, _, stderr) = run_in(&repo, &["--no-lint", "-s", scan_dir]);
    assert_eq!(code, want_code, "stderr: {stderr}");
}

#[rstest]
#[case::superproject_device("../.gitignore", "/dev/null", 1)]
#[case::superproject_outside("../.gitignore", "../rules", 1)]
#[case::above_every_repo("../../.ignore", "/dev/null", 1)]
#[case::above_every_repo_regular("../../.ignore", "rules", 0)]
fn scan_checks_ignore_files_above_a_submodule(
    #[case] link: &str,
    #[case] linked: &str,
    #[case] want_code: i32,
) {
    let tmp = TempDir::new().unwrap();
    let submodule = tmp.path().join("repo/sub");
    write_files(
        &submodule,
        &[
            ("../.git/HEAD", ""),
            (".git", "gitdir: ../.git/modules/sub"),
            ("../../rules", ""),
            ("../b.py", LABELLED),
            (
                "a.py",
                "# LINT.IfChange\n# LINT.ThenChange(\"../b.py#x\")\n",
            ),
        ],
    );
    symlink(linked, submodule.join(link)).unwrap();
    let (code, _, stderr) = run_in(&submodule, &["--no-lint", "-s", "."]);
    assert_eq!(code, want_code, "stderr: {stderr}");
}

#[rstest]
#[case::link_to_the_repo("repo", "../alias/sub")]
#[case::link_to_a_nested_repo("repo/sub", "../alias")]
#[case::parent_of_a_link("repo/sub/deeper", "../alias/..")]
fn scan_dir_reached_through_a_link_belongs_to_the_repo(
    #[case] linked: &str,
    #[case] scan_dir: &str,
) {
    let tmp = TempDir::new().unwrap();
    let repo = tmp.path().join("repo");
    let source = "# LINT.IfChange\n# LINT.ThenChange(\"../b.py#x\", \"/c.py#x\")\n";
    write_files(
        &repo,
        &[
            (".git/HEAD", ""),
            ("sub/.git/HEAD", ""),
            ("sub/a.py", source),
            ("sub/c.py", LABELLED),
            ("sub/deeper/d.py", ""),
            ("b.py", LABELLED),
        ],
    );
    symlink(linked, tmp.path().join("alias")).unwrap();
    let (code, _, stderr) = run_in(&repo, &["--no-lint", "-s", scan_dir]);
    assert_eq!(code, 0, "stderr: {stderr}");
}
