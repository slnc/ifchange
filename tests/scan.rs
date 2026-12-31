mod common;

use common::*;
use std::fs;
use std::process::Command;
use tempfile::TempDir;

#[test]
fn scan_mode_duplicate_labels() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[(
            "dup.ts",
            "// LINT.IfChange(\"foo\")\n// LINT.IfChange(\"bar\")\n// LINT.IfChange(\"foo\")\n",
        )],
    );
    let (code, _, _) = run_scan(dir.path(), &[]);
    assert_eq!(code, 1);
}

#[test]
fn scan_mode_unique_labels() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "ok.ts",
                "// LINT.IfChange(\"a\")\n// LINT.ThenChange(\"other.ts\")\n// LINT.IfChange(\"b\")\n// LINT.ThenChange(\"other.ts\")\n",
            ),
            ("other.ts", "target\n"),
        ],
    );
    let (code, _, _) = run_scan(dir.path(), &[]);
    assert_eq!(code, 0);
}

#[test]
fn scan_mode_skips_non_lint_files() {
    let dir = TempDir::new().unwrap();
    write_files(dir.path(), &[("plain.ts", "const x = 1;\n")]);
    let (code, _, _) = run_scan(dir.path(), &[]);
    assert_eq!(code, 0);
}

#[cfg(unix)]
#[test]
fn scan_mode_unreadable_file_is_skipped() {
    use std::os::unix::fs::PermissionsExt;
    let dir = TempDir::new().unwrap();
    let path = dir.path().join("secret.ts");
    fs::write(&path, "// LINT.IfChange\n").unwrap();
    let mut perms = fs::metadata(&path).unwrap().permissions();
    perms.set_mode(0o000);
    fs::set_permissions(&path, perms).unwrap();

    let output = Command::new(binary_path())
        .args(["-s", &dir.path().to_string_lossy()])
        .output()
        .unwrap();

    // Restore permissions for temp dir cleanup.
    let mut restore = fs::metadata(&path).unwrap().permissions();
    restore.set_mode(0o644);
    fs::set_permissions(&path, restore).unwrap();

    assert_eq!(output.status.code().unwrap(), 0);
}

#[test]
fn scan_mode_verbose_and_parse_error() {
    let dir = TempDir::new().unwrap();
    write_files(dir.path(), &[("bad.ts", "// LINT.ThenChange(\n")]);
    let (code, _, stderr) = run_scan(dir.path(), &["-d"]);
    assert_eq!(code, 1);
    assert!(stderr.contains("Scanning:"), "stderr: {}", stderr);
    assert!(
        stderr.contains("Malformed LINT.ThenChange"),
        "stderr: {}",
        stderr
    );
}

#[test]
fn scan_mode_skips_binary_files() {
    let dir = TempDir::new().unwrap();
    fs::write(dir.path().join("binary.rs"), b"\x00\x01\x02\x03\xff\xfe").unwrap();
    let output = Command::new(binary_path())
        .arg("--scan")
        .arg(dir.path().join("binary.rs").to_string_lossy().to_string())
        .output()
        .unwrap();
    let code = output.status.code().unwrap_or(-1);
    assert!(code == 0 || code == 2, "unexpected exit code: {code}");
}

#[test]
fn scan_mode_lowercase_directives() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "lower.ts",
                "// lint.ifchange(\"lbl\")\nconst v = 1;\n// lint.thenchange(\"other.ts\")\n",
            ),
            ("other.ts", "target\n"),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint", "-v"]);
    assert_eq!(code, 0);
    assert!(
        stderr.contains("1 file") || stderr.contains("1 directive"),
        "scan should detect lowercase directives, stderr: {}",
        stderr
    );
}

#[test]
fn scan_mode_lowercase_duplicate_labels() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[(
            "dup_lower.ts",
            "// lint.ifchange(\"foo\")\n// lint.ifchange(\"foo\")\n",
        )],
    );
    let (code, _, _) = run_scan(dir.path(), &["--no-lint"]);
    assert_eq!(
        code, 1,
        "duplicate lowercase labels should be detected as errors"
    );
}

#[test]
fn scan_mode_mixed_case_directives() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "upper.ts",
                "// LINT.IFCHANGE(\"a\")\ncode\n// LINT.THENCHANGE(\"other.ts\")\n",
            ),
            (
                "lower.py",
                "# lint.ifchange(\"b\")\ncode\n# lint.thenchange(\"other.py\")\n",
            ),
            (
                "mixed.rs",
                "// Lint.IfChange(\"c\")\ncode\n// Lint.ThenChange(\"other.rs\")\n",
            ),
            (
                "weird.go",
                "// lInT.iFcHaNgE(\"d\")\ncode\n// LINT.thenchange(\"other.go\")\n",
            ),
            ("other.ts", "target\n"),
            ("other.py", "target\n"),
            ("other.rs", "target\n"),
            ("other.go", "target\n"),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint", "-v"]);
    assert_eq!(code, 0, "stderr: {}", stderr);
    assert!(
        stderr.contains("4 with directives") && stderr.contains("4 directive pairs"),
        "scan should detect all 4 files with mixed-case directives, stderr: {}",
        stderr
    );
}

#[test]
fn scan_mode_mixed_case_label_endlabel() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[("labels.ts", "// lint.label(\"sec\")\ncode\n// LINT.EndLabel\n// Lint.Label(\"other\")\nmore\n// LINT.ENDLABEL\n")],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint", "-v"]);
    assert_eq!(
        code, 0,
        "mixed-case labels should parse without error, stderr: {}",
        stderr
    );
}

#[test]
fn scan_mode_mixed_case_duplicate_across_casing() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[(
            "case.ts",
            "// lint.ifchange(\"foo\")\n// LINT.IFCHANGE(\"foo\")\n",
        )],
    );
    let (code, _, _) = run_scan(dir.path(), &["--no-lint"]);
    assert_eq!(
        code, 1,
        "duplicate label 'foo' should be detected regardless of directive casing"
    );
}

#[test]
fn scan_mode_mixed_case_pair_within_file() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "mixed_pair.ts",
                "// lint.ifchange\ncode\n// LINT.THENCHANGE(\"other.ts\")\n",
            ),
            ("other.ts", "target\n"),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint", "-v"]);
    assert_eq!(
        code, 0,
        "mixed-case pair should be valid, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("1 pair"),
        "should detect 1 pair, stderr: {}",
        stderr
    );
}

#[test]
fn scan_prefilter_rejects_non_directive_lint_dot() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            // "lint." in a path/identifier should NOT count as "with directives"
            ("eslint.ts", "import eslint from 'eslint.config';\n"),
            ("pylint.py", "# pylint.disable=no-member\n"),
            (
                "build.json",
                "{\"files\": [\"eslint.config.js\", \"pylint.rc\"]}\n",
            ),
            // But a real directive should still be detected
            (
                "real.ts",
                "// LINT.IfChange\ncode\n// LINT.ThenChange(\"other.ts\")\n",
            ),
            ("other.ts", "target\n"),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint", "-v"]);
    assert_eq!(code, 0, "stderr: {}", stderr);
    assert!(
        stderr.contains("1 with directives"),
        "only the real directive file should count, stderr: {}",
        stderr
    );
}

#[test]
fn scan_detects_missing_target_file() {
    // a.py references b.py which doesn't exist. Scan should report an error.
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[(
            "a.py",
            "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"b.py\")\n",
        )],
    );
    let (code, _, stderr) = run_scan(dir.path(), &[]);
    assert_eq!(
        code, 1,
        "scan should fail when target file doesn't exist, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("b.py"),
        "error should mention the missing target, stderr: {}",
        stderr
    );
}

#[test]
fn scan_accepts_existing_target_file() {
    // a.py references b.py which exists. Scan should pass.
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "a.py",
                "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"b.py\")\n",
            ),
            ("b.py", "target content\n"),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &[]);
    assert_eq!(
        code, 0,
        "scan should pass when target file exists, stderr: {}",
        stderr
    );
}

#[test]
fn scan_detects_missing_labeled_target_file() {
    // a.py references b.py#section which doesn't exist. Scan should report an error.
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[(
            "a.py",
            "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"b.py#section\")\n",
        )],
    );
    let (code, _, stderr) = run_scan(dir.path(), &[]);
    assert_eq!(
        code, 1,
        "scan should fail when labeled target file doesn't exist, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("b.py"),
        "error should mention the missing target, stderr: {}",
        stderr
    );
}

#[test]
fn scan_self_referencing_target_is_ok() {
    // a.py references itself (same file). Should pass since the file exists.
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[(
            "a.py",
            "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"a.py\")\n",
        )],
    );
    let (code, _, stderr) = run_scan(dir.path(), &[]);
    assert_eq!(
        code, 0,
        "self-referencing target should pass, stderr: {}",
        stderr
    );
}

#[test]
fn scan_verbose_shows_summary() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "a.ts",
                "// LINT.IfChange\nconst v = 1;\n// LINT.ThenChange(\"b.ts\")\n",
            ),
            ("b.ts", "target\n"),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint", "-v"]);
    assert_eq!(code, 0);
    assert!(
        stderr.contains("Scan summary:"),
        "scan verbose should show summary, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("pair"),
        "scan verbose should mention pairs, stderr: {}",
        stderr
    );
}

// ── Multi-line ThenChange without brackets (scan) ──

#[test]
fn scan_multiline_thenchange_no_brackets_valid() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "src.ts",
                "// LINT.IfChange\nconst v = 1;\n// LINT.ThenChange(\n//   \"a.ts\",\n//   \"b.ts\",\n// )\n",
            ),
            ("a.ts", ""),
            ("b.ts", ""),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint", "-v"]);
    assert_eq!(
        code, 0,
        "valid multi-line no-brackets should pass scan, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("1 directive pair"),
        "should detect 1 pair, stderr: {}",
        stderr
    );
}

#[test]
fn scan_multiline_thenchange_no_brackets_unclosed_error() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[(
            "bad.ts",
            "// LINT.ThenChange(\n//   \"a.ts\",\n//   \"b.ts\",\n",
        )],
    );
    let (code, _, stderr) = run_scan(dir.path(), &[]);
    assert_eq!(
        code, 1,
        "unclosed multi-line should fail scan, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("Malformed LINT.ThenChange"),
        "stderr: {}",
        stderr
    );
}

#[test]
fn scan_multiline_thenchange_no_brackets_multiple_pairs() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "multi.ts",
                "// LINT.IfChange\nconst a = 1;\n// LINT.ThenChange(\n//   \"x.ts\",\n//   \"y.ts\",\n// )\n// LINT.IfChange\nconst b = 2;\n// LINT.ThenChange(\n//   \"z.ts\",\n// )\n",
            ),
            ("x.ts", ""),
            ("y.ts", ""),
            ("z.ts", ""),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint", "-v"]);
    assert_eq!(
        code, 0,
        "multiple pairs should pass scan, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("2 directive pairs"),
        "should detect 2 pairs, stderr: {}",
        stderr
    );
}

// ── Orphan / structural pairing tests (scan) ──

#[test]
fn scan_orphan_thenchange_no_preceding_ifchange() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            ("orphan.ts", "// LINT.ThenChange(\"other.ts\")\n"),
            ("other.ts", "target\n"),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint"]);
    assert_eq!(
        code, 1,
        "scan should detect orphan ThenChange without IfChange, stderr: {}",
        stderr
    );
}

#[test]
fn scan_orphan_ifchange_no_thenchange() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[("orphan.ts", "// LINT.IfChange\nconst x = 1;\n")],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint"]);
    assert_eq!(
        code, 1,
        "scan should detect orphan IfChange without ThenChange, stderr: {}",
        stderr
    );
}

#[test]
fn scan_double_ifchange_without_thenchange() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "double.ts",
                "// LINT.IfChange(\"first\")\n// LINT.IfChange(\"second\")\nconst x = 1;\n// LINT.ThenChange(\"other.ts\")\n",
            ),
            ("other.ts", "target\n"),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint"]);
    assert_eq!(
        code, 1,
        "scan should detect consecutive IfChange without ThenChange, stderr: {}",
        stderr
    );
}

// ── BOM handling in scan ──

#[test]
fn scan_bom_file_parses_correctly() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "bom.py",
                "\u{FEFF}# LINT.IfChange\nVALUE = 1\n# LINT.ThenChange(\"other.py\")\n",
            ),
            ("other.py", "VALUE = 1\n"),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint", "-v"]);
    assert_eq!(
        code, 0,
        "BOM file should parse directives correctly in scan, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("1 directive pair"),
        "should detect 1 pair in BOM file, stderr: {}",
        stderr
    );
}

// ── Files with spaces in paths (scan) ──

#[test]
fn scan_files_with_spaces_in_path() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "my dir/my file.py",
                "# LINT.IfChange\nVALUE = 1\n# LINT.ThenChange(\"other file.py\")\n",
            ),
            ("my dir/other file.py", "VALUE = 1\n"),
        ],
    );
    let scan_dir = dir.path().join("my dir");
    let (code, _, stderr) = run_scan(&scan_dir, &["--no-lint", "-v"]);
    assert_eq!(
        code, 0,
        "files with spaces should be scanned correctly, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("1 directive pair"),
        "should detect 1 pair in spaced path, stderr: {}",
        stderr
    );
}

// ── Missing label in target file (scan) ──

#[test]
fn scan_missing_label_in_existing_target() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "a.py",
                "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"b.py#missing\")\n",
            ),
            (
                "b.py",
                "# LINT.Label(\"b\")\n# LINT.EndLabel\n# LINT.Label(\"a\")\n# LINT.EndLabel\n",
            ),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &[]);
    assert_eq!(
        code, 1,
        "scan should fail when referenced label doesn't exist in target, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("label 'missing' not found in 'b.py' (available: a, b)"),
        "error should list the labels in order, stderr: {}",
        stderr
    );
}

#[test]
fn scan_label_exists_in_target_passes() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "a.py",
                "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"b.py#present\")\n",
            ),
            (
                "b.py",
                "# LINT.Label(\"present\")\nstuff\n# LINT.EndLabel\n",
            ),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &[]);
    assert_eq!(
        code, 0,
        "scan should pass when referenced label exists in target, stderr: {}",
        stderr
    );
}

#[test]
fn scan_self_reference_label_exists_passes() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[(
            "a.py",
            "# LINT.Label(\"section\")\nstuff\n# LINT.EndLabel\n# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"#section\")\n",
        )],
    );
    let (code, _, stderr) = run_scan(dir.path(), &[]);
    assert_eq!(
        code, 0,
        "self-reference to existing label should pass, stderr: {}",
        stderr
    );
}

#[test]
fn scan_self_reference_label_missing_fails() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[(
            "a.py",
            "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"#nonexistent\")\n",
        )],
    );
    let (code, _, stderr) = run_scan(dir.path(), &[]);
    assert_eq!(
        code, 1,
        "self-reference to missing label should fail, stderr: {}",
        stderr
    );
}

// ── Target file read/parse failure surfaced as error ──

#[test]
fn scan_target_outside_tree_with_broken_directives_reports_error() {
    // Target file is outside the scan tree and has malformed directives.
    // The scan should surface the parse error instead of silently skipping
    // label validation.
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (".git/HEAD", ""),
            (
                "src/a.py",
                "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"../shared/b.py#section\")\n",
            ),
            (
                "shared/b.py",
                "# LINT.Label(\"section\")\nstuff\n# LINT.ThenChange(\n",
            ),
        ],
    );
    // Only scan the src/ subdirectory; shared/b.py is outside the walk tree
    let scan_dir = dir.path().join("src");
    let (code, _, stderr) = run_scan(&scan_dir, &["--no-lint"]);
    assert_eq!(
        code, 1,
        "scan should fail when target outside tree has broken directives, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("Malformed LINT.ThenChange"),
        "error should mention the problematic target, stderr: {}",
        stderr
    );
}

// ── Directory target with multi-line ThenChange ──

#[test]
fn scan_multiline_thenchange_with_dir_target() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "src.ts",
                "// LINT.IfChange\nconst v = 1;\n// LINT.ThenChange(\n//   \"lib/\",\n//   \"config.ts\",\n// )\n",
            ),
            ("lib/utils.ts", "content\n"),
            ("config.ts", "content\n"),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint"]);
    assert_eq!(
        code, 0,
        "multi-line ThenChange with dir target should pass scan, stderr: {}",
        stderr
    );
}

#[test]
fn scan_multiline_thenchange_with_missing_dir_target() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[(
            "src.ts",
            "// LINT.IfChange\nconst v = 1;\n// LINT.ThenChange(\n//   \"missing_dir/\",\n//   \"config.ts\",\n// )\n",
        )],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint"]);
    assert_eq!(
        code, 1,
        "multi-line ThenChange with missing dir target should fail, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("missing_dir/"),
        "error should mention missing dir, stderr: {}",
        stderr
    );
}

// ── Absolute directory target in scan ──

#[test]
fn scan_absolute_dir_target() {
    let dir = TempDir::new().unwrap();
    std::fs::create_dir_all(dir.path().join(".git")).unwrap();
    write_files(
        dir.path(),
        &[
            (
                "src/a.py",
                "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"/lib/\")\n",
            ),
            ("lib/utils.py", "content\n"),
        ],
    );
    let (code, _, stderr) = run_scan_in_repo(dir.path(), &["--no-lint"]);
    assert_eq!(
        code, 0,
        "absolute dir target should resolve from repo root, stderr: {}",
        stderr
    );
}

#[test]
fn scan_absolute_dir_target_missing() {
    let dir = TempDir::new().unwrap();
    std::fs::create_dir_all(dir.path().join(".git")).unwrap();
    write_files(
        dir.path(),
        &[(
            "src/a.py",
            "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"/missing_lib/\")\n",
        )],
    );
    let (code, _, stderr) = run_scan_in_repo(dir.path(), &["--no-lint"]);
    assert_eq!(
        code, 1,
        "absolute dir target that doesn't exist should fail, stderr: {}",
        stderr
    );
}

// ── Directory target scan tests ──

#[test]
fn scan_directory_target_exists() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "a.py",
                "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"subdir/\")\n",
            ),
            ("subdir/file.py", "content\n"),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint"]);
    assert_eq!(
        code, 0,
        "scan should pass when directory target exists, stderr: {}",
        stderr
    );
}

#[test]
fn scan_directory_target_does_not_exist() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[(
            "a.py",
            "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"missing_dir/\")\n",
        )],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint"]);
    assert_eq!(
        code, 1,
        "scan should fail when directory target doesn't exist, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("missing_dir/"),
        "error should mention the missing target, stderr: {}",
        stderr
    );
}

#[test]
fn scan_bare_directory_without_trailing_slash() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "a.py",
                "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"subdir\")\n",
            ),
            ("subdir/file.py", "content\n"),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint"]);
    assert_eq!(
        code, 1,
        "scan should fail when target is a directory without trailing slash, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("is a directory") && stderr.contains("trailing '/'"),
        "error should suggest adding trailing slash, stderr: {}",
        stderr
    );
}

#[test]
fn scan_directory_target_with_label_rejected() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "a.py",
                "# LINT.IfChange\nvalue = 1\n# LINT.ThenChange(\"subdir/#label\")\n",
            ),
            ("subdir/file.py", "content\n"),
        ],
    );
    let (code, _, stderr) = run_scan(dir.path(), &["--no-lint"]);
    assert_eq!(
        code, 1,
        "scan should fail when directory target has a label, stderr: {}",
        stderr
    );
    assert!(
        stderr.contains("labels are not supported for directory targets"),
        "error should mention labels not supported for dir targets, stderr: {}",
        stderr
    );
}

#[test]
fn scan_reports_every_reference_to_a_broken_target_at_its_own_line() {
    let dir = TempDir::new().unwrap();
    let guards = "# LINT.IfChange\n# LINT.ThenChange(\"/t.py#a\")\n".repeat(2);
    write_files(
        dir.path(),
        &[
            ("a.py", guards.as_str()),
            ("sub/b.py", guards.as_str()),
            ("t.py", "# LINT.ThenChange(\n"),
        ],
    );
    let (_, _, stderr) = run_scan_in_repo(dir.path(), &["--no-lint"]);
    for source in ["a.py:2", "a.py:4", "b.py:2", "b.py:4"] {
        let want = format!("{source}: failed to check '/t.py': Malformed LINT.ThenChange");
        assert_eq!(stderr.matches(&want).count(), 1, "{want}, stderr: {stderr}");
    }
}

#[cfg(unix)]
#[test]
fn scan_names_a_broken_link_target_by_the_path_of_the_link() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            (
                "a.py",
                "# LINT.IfChange\n# LINT.ThenChange(/links/t.py#x)\n",
            ),
            ("data/t.sql", "# LINT.ThenChange(\n"),
            ("links/.keep", ""),
        ],
    );
    std::os::unix::fs::symlink("../data/t.sql", dir.path().join("links/t.py")).unwrap();
    let (_, _, stderr) = run_scan_in_repo(dir.path(), &["--no-lint"]);
    let want = "a.py:2: failed to check '/links/t.py': Malformed LINT.ThenChange";
    assert!(stderr.contains(want), "stderr: {stderr}");
    assert!(stderr.contains(" links/t.py:1"), "stderr: {stderr}");
}

#[cfg(unix)]
#[test]
fn scan_uses_the_comment_syntax_of_the_name_a_target_is_referred_by() {
    let dir = TempDir::new().unwrap();
    write_files(
        dir.path(),
        &[
            ("a.py", "# LINT.IfChange\n# LINT.ThenChange(\"/t.sql#x\")\n# LINT.IfChange\n# LINT.ThenChange(\"/t.py#x\")\n"),
            ("t.sql", "-- LINT.Label(\"x\")\n-- LINT.EndLabel\n"),
        ],
    );
    std::os::unix::fs::symlink("t.sql", dir.path().join("t.py")).unwrap();
    let (code, _, stderr) = run_scan_in_repo(dir.path(), &["--no-lint"]);
    assert_eq!(code, 1, "stderr: {stderr}");
    assert!(stderr.contains("a.py:4: label 'x' not found in '/t.py' (available: none)"));
    assert!(!stderr.contains("a.py:2"), "stderr: {stderr}");
}

#[test]
fn scan_reports_errors_in_path_order() {
    let dir = TempDir::new().unwrap();
    let guards = "# LINT.IfChange\n# LINT.ThenChange(/missing.py)\n".repeat(2);
    for i in 10..60 {
        let name = format!("d{}/f{i}.py", i % 7);
        write_files(dir.path(), &[(name.as_str(), guards.as_str())]);
    }
    let (_, _, stderr) = run_scan_in_repo(dir.path(), &["--no-lint", "-j", "8"]);
    let errors: Vec<&str> = stderr
        .lines()
        .filter(|line| line.contains("missing.py"))
        .collect();
    assert_eq!(errors.len(), 100, "stderr: {stderr}");
    assert!(errors.windows(2).all(|pair| pair[0] < pair[1]), "{stderr}");
}
