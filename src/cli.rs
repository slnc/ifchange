use clap::Parser;
use ignore::overrides::OverrideBuilder;
use ignore::{DirEntry, WalkBuilder, WalkState};
use is_terminal::IsTerminal;
use std::collections::HashMap;
use std::io::Read;
use std::path::PathBuf;
use std::process;
use std::sync::atomic::{AtomicBool, AtomicUsize, Ordering};
use std::sync::{Arc, Mutex};

use crate::diff::parse_changed_lines;
use crate::directive::{
    directives_have_label, parse_directives_from_content, validate_directive_pairing,
    validate_directive_uniqueness,
};
use crate::engine::{find_repo_root, lint_changes, normalize_path_str, split_target_label};
use crate::model::{Directive, FileChanges};
use crate::repo_files::RepoFiles;
use crate::target_labels::TargetLabels;
use crate::text::{decode_diff, decode_source};

/// Idle walker threads poll each other, so many of them slow scan down.
const MAX_JOBS: usize = 256;

static COLOR_ENABLED: AtomicBool = AtomicBool::new(false);

fn setup_color() {
    let enabled = std::io::stderr().is_terminal() && std::env::var_os("NO_COLOR").is_none();
    COLOR_ENABLED.store(enabled, Ordering::Relaxed);
}

fn red(s: &str) -> String {
    if COLOR_ENABLED.load(Ordering::Relaxed) {
        format!("\x1b[31m{}\x1b[0m", s)
    } else {
        s.to_string()
    }
}

fn dim(s: &str) -> String {
    if COLOR_ENABLED.load(Ordering::Relaxed) {
        format!("\x1b[2m{}\x1b[0m", s)
    } else {
        s.to_string()
    }
}

#[derive(Parser)]
#[command(
    name = "ifchange",
    version,
    about = "Linter for enforcing conditional change directives",
    after_help = "\
Directives:
  Mark related code with comment directives (use your language's comment style):

  # LINT.IfChange                             Open a guarded section
  env:
    DATABASE_URL: postgres://prod:5432/myapp
  # LINT.ThenChange(src/config.py#env)        Close it; list files that must co-change

  # LINT.Label(env)                           Named target section
  DATABASE_URL = os.environ[\"DATABASE_URL\"]
  # LINT.EndLabel

  Multiple targets: LINT.ThenChange(a.py#foo, b.py)
  Self-reference:   LINT.ThenChange(#other-label)

Examples:
  git diff HEAD~1 | ifchange                  Lint a diff from stdin
  ifchange changes.diff                       Lint a diff file
  ifchange --no-lint                          Validate directive syntax only
  ifchange --no-lint -s ./src                 Scan a specific directory
  git diff HEAD~1 | ifchange --no-scan        Lint only, skip syntax scan
  ifchange -i '**/*.sql' f.diff               Ignore files matching a glob
  ifchange -i 'config.toml#db' f.diff         Ignore a labeled section

Exit codes: 0 = ok, 1 = lint errors, 2 = fatal error"
)]
pub struct Cli {
    /// Diff file path, or '-' / omit to read from stdin
    pub diff_file: Option<String>,

    /// Warn on lint errors but exit with code 0
    #[arg(short = 'w', long = "warn")]
    pub warn: bool,

    /// Show processing details and validation summary
    #[arg(short = 'v', long = "verbose")]
    pub verbose: bool,

    /// Show per-file processing details (implies --verbose)
    #[arg(short = 'd', long = "debug")]
    pub debug: bool,

    /// Number of parallel tasks (0 for auto-detect based on CPU cores)
    #[arg(short = 'j', long = "jobs", default_value = "0")]
    pub jobs: usize,

    /// Ignore specified file or file#label during linting (repeatable)
    #[arg(short = 'i', long = "ignore")]
    pub ignore: Vec<String>,

    /// Scan directory for LINT directive errors (default: current directory)
    #[arg(short = 's', long = "scan")]
    pub scan: Option<String>,

    /// Skip directive syntax scan
    #[arg(long = "no-scan")]
    pub no_scan: bool,

    /// Skip diff-based lint
    #[arg(long = "no-lint")]
    pub no_lint: bool,
}

pub fn run(cli: Cli) -> i32 {
    setup_color();

    if cli.no_scan && cli.no_lint {
        eprintln!(
            "{} --no-scan and --no-lint cannot both be set",
            red("Error:")
        );
        return 2;
    }

    let debug = cli.debug;
    let verbose = cli.verbose || debug;

    // Discover repo root for resolving repo-relative paths.
    let cwd = std::env::current_dir().ok();
    let repo_root = cwd.as_ref().and_then(|c| find_repo_root(c));

    let root_display = if verbose {
        repo_root.as_ref().map(|root| {
            if cwd.as_ref() == Some(root) {
                ".".to_string()
            } else {
                root.display().to_string()
            }
        })
    } else {
        None
    };

    let root = repo_root
        .or(cwd)
        .unwrap_or_else(|| std::path::PathBuf::from("."));

    run_inner(cli, verbose, debug, &root, root_display.as_deref())
}

fn run_inner(
    cli: Cli,
    verbose: bool,
    debug: bool,
    repo_root: &std::path::Path,
    root_display: Option<&str>,
) -> i32 {
    let jobs = if cli.jobs > 0 {
        cli.jobs.min(MAX_JOBS)
    } else {
        std::thread::available_parallelism().map_or(1, usize::from)
    };

    if verbose {
        if let Some(rd) = root_display {
            eprintln!("{}", dim(&format!("root: {} | jobs: {}", rd, jobs)));
        } else {
            eprintln!("{}", dim(&format!("jobs: {}", jobs)));
        }
        if debug {
            eprintln!();
        }
    }

    let mut exit_code = 0;
    let mut scan_errors = 0usize;
    let mut lint_errors = 0usize;

    if !cli.no_scan {
        let scan_dir = cli.scan.as_deref().unwrap_or(".");
        let files = repo_files_for_scan(cli.scan.as_deref(), repo_root);
        let (scan_exit, scan_err_count) = run_scan(scan_dir, jobs, verbose, debug, &files);
        scan_errors = scan_err_count;
        exit_code = exit_code.max(scan_exit);
    }

    if !cli.no_lint {
        rayon::ThreadPoolBuilder::new()
            .num_threads(jobs)
            .build_global()
            .ok();
        let (lint_exit, lint_err_count) = match run_lint_phase(&cli, verbose, debug, repo_root) {
            Ok(result) => result,
            Err(fatal) => return fatal,
        };
        lint_errors = lint_err_count;
        exit_code = exit_code.max(lint_exit);
    }

    print_error_summary(scan_errors, lint_errors);
    exit_code
}

fn repo_files_for_scan(dir: Option<&str>, repo_root: &std::path::Path) -> RepoFiles {
    let Some(dir) = dir else {
        return RepoFiles::new(repo_root);
    };
    let mut path = std::env::current_dir().unwrap_or_else(|_| repo_root.to_path_buf());
    for component in std::path::Path::new(dir).components() {
        match component {
            std::path::Component::ParentDir => {
                if path.is_symlink() {
                    path = path.canonicalize().unwrap_or(path);
                }
                path.pop();
            }
            other => path.push(other),
        }
    }
    let scan_root = find_repo_root(&path).unwrap_or_else(|| {
        if path.is_file() {
            path.pop();
        }
        path.clone()
    });
    let real_repo_root = repo_root.canonicalize().ok();
    let in_current_repo = path.ancestors().take(2).any(|dir| {
        dir.canonicalize()
            .ok()
            .zip(real_repo_root.as_ref())
            .is_some_and(|(dir, repo_root)| dir.starts_with(repo_root))
    });
    let boundary = if in_current_repo {
        repo_root
    } else {
        &scan_root
    };
    RepoFiles::with_boundary(&scan_root, boundary)
}

/// Read diff text from a file path or stdin.
fn read_diff(diff_file: Option<&str>) -> Result<String, i32> {
    match diff_file {
        Some(path) if path != "-" => std::fs::read(path).map(decode_diff).map_err(|e| {
            eprintln!("{} {}", red("Error:"), e);
            2
        }),
        _ => {
            let mut buf = Vec::new();
            std::io::stdin().read_to_end(&mut buf).map_err(|e| {
                eprintln!("{} reading stdin: {}", red("Error:"), e);
                2
            })?;
            Ok(decode_diff(buf))
        }
    }
}

fn parse_diff(diff_text: &str) -> Result<HashMap<String, FileChanges>, i32> {
    let changes = parse_changed_lines(diff_text);
    let trimmed = diff_text.trim();
    let is_diff = !changes.is_empty()
        || trimmed.is_empty()
        || ["---", "diff --git", "index "]
            .iter()
            .any(|marker| trimmed.contains(marker));
    if is_diff {
        return Ok(changes);
    }
    let snippet: String = trimmed.chars().take(100).collect();
    eprintln!(
        "{} Invalid diff input: no file changes detected (snippet: \"{}...\")",
        red("Error:"),
        snippet.replace('\n', "\\n")
    );
    Err(2)
}

/// Run the lint phase: read diff, validate, lint, and print results.
/// Returns `Ok((exit_code, error_count))` or `Err(fatal_exit_code)`.
fn run_lint_phase(
    cli: &Cli,
    verbose: bool,
    debug: bool,
    repo_root: &std::path::Path,
) -> Result<(i32, usize), i32> {
    let changes = parse_diff(&read_diff(cli.diff_file.as_deref())?)?;

    let result = lint_changes(&changes, verbose, debug, &cli.ignore, repo_root);
    let lint_errors = result.messages.len();

    if verbose {
        print_lint_summary(&result, lint_errors, debug);
    }

    if verbose && !result.messages.is_empty() {
        eprintln!();
    }
    for msg in &result.messages {
        eprintln!("{}", red(msg));
    }

    let exit = if cli.warn && result.exit_code == 1 {
        0
    } else {
        result.exit_code
    };
    Ok((exit, lint_errors))
}

fn print_lint_summary(result: &crate::model::LintResult, lint_errors: usize, debug: bool) {
    eprintln!();
    if debug {
        eprintln!();
    }
    let header = if result.files_checked > 0 {
        format!(
            "Lint summary: {} {} checked, {} {} in diff",
            result.files_checked,
            if result.files_checked == 1 {
                "file"
            } else {
                "files"
            },
            result.pairs_checked,
            if result.pairs_checked == 1 {
                "pair"
            } else {
                "pairs"
            },
        )
    } else {
        format!(
            "Lint summary: {} {} in diff",
            result.pairs_checked,
            if result.pairs_checked == 1 {
                "pair"
            } else {
                "pairs"
            },
        )
    };
    if lint_errors > 0 {
        let error_part = format!(
            ", {} {}",
            lint_errors,
            if lint_errors == 1 { "error" } else { "errors" },
        );
        eprintln!("{}{}", dim(&header), red(&error_part));
    } else {
        eprintln!("{}", dim(&header));
    }

    for msg in &result.verbose_messages {
        eprintln!("{}", dim(msg));
    }
}

fn print_error_summary(scan_errors: usize, lint_errors: usize) {
    let total_errors = scan_errors + lint_errors;
    if total_errors > 0 {
        let mut parts: Vec<String> = Vec::new();
        if scan_errors > 0 {
            parts.push(format!("{} scan", scan_errors));
        }
        if lint_errors > 0 {
            parts.push(format!("{} lint", lint_errors));
        }
        eprintln!(
            "\n{}",
            red(&format!(
                "found {} {} ({})",
                total_errors,
                if total_errors == 1 { "error" } else { "errors" },
                parts.join(", ")
            ))
        );
    }
}

fn validate_thenchange_targets(
    directives: &[Directive],
    parent: &std::path::Path,
    files: &RepoFiles,
    labels: &TargetLabels,
    file_path: &str,
) -> Vec<String> {
    let mut errors = Vec::new();

    for d in directives {
        if let Directive::ThenChange { line, target } = d {
            let (target_name, label) = split_target_label(target);

            // Self-reference: validate label exists in own file
            if target_name.is_empty() {
                if let Some(label_name) = label {
                    if !directives_have_label(directives, label_name) {
                        errors.push(format!(
                            "error: {}:{}: self-reference label '{}' not found in file",
                            file_path, line, label_name
                        ));
                    }
                }
                continue;
            }

            let resolved = if let Some(stripped) = target_name.strip_prefix('/') {
                let normalized = normalize_path_str(stripped.trim_start_matches('/'));
                files.path(&normalized)
            } else {
                parent.join(target_name)
            };
            if target_name.ends_with('/') {
                // Directory target
                if label.is_some() {
                    errors.push(format!(
                        "error: {}:{}: labels are not supported for directory targets ('{}')",
                        file_path, line, target_name
                    ));
                } else if !resolved.is_dir() {
                    errors.push(format!(
                        "error: {}:{}: ThenChange target '{}' does not exist",
                        file_path, line, target_name
                    ));
                }
            } else if resolved.is_dir() {
                errors.push(format!(
                    "error: {}:{}: ThenChange target '{}' is a directory; add trailing '/' if intentional",
                    file_path, line, target_name
                ));
            } else if !resolved.is_file() {
                errors.push(format!(
                    "error: {}:{}: ThenChange target '{}' does not exist",
                    file_path, line, target_name
                ));
            } else if let Some(label_name) = label {
                if let Err(reason) = labels.check(&resolved, target_name, label_name) {
                    errors.push(format!("error: {file_path}:{line}: {reason}"));
                }
            }
        }
    }
    errors
}

fn counted(count: usize, noun: &str) -> String {
    format!("{count} {noun}{}", if count == 1 { "" } else { "s" })
}

#[derive(Default)]
struct FileReport {
    pairs: usize,
    labels: usize,
    errors: Vec<String>,
}

impl FileReport {
    fn summary(&self) -> Option<String> {
        let parts: Vec<String> = [(self.pairs, "pair"), (self.labels, "label")]
            .into_iter()
            .filter(|(count, _)| *count > 0)
            .map(|(count, noun)| counted(count, noun))
            .collect();
        (!parts.is_empty()).then(|| parts.join(", "))
    }
}

/// Returns `None` if the file has no directives.
fn check_file(
    path: &std::path::Path,
    files: &RepoFiles,
    labels: &TargetLabels,
) -> Option<FileReport> {
    let content = decode_source(std::fs::read(path).ok()?)?;
    let has_directives = content.as_bytes().windows(6).any(|w| {
        w[..5].eq_ignore_ascii_case(b"LINT.") && matches!(w[5] | 0x20, b'i' | b't' | b'l' | b'e')
    });
    if !has_directives {
        return None;
    }

    let file_path = path.to_string_lossy();
    let directives = match parse_directives_from_content(&content, &file_path) {
        Ok(directives) => directives,
        Err(error) => {
            return Some(FileReport {
                errors: vec![error.to_string()],
                ..FileReport::default()
            });
        }
    };
    let count = |is_kind: fn(&Directive) -> bool| directives.iter().filter(|d| is_kind(d)).count();
    let parent = path.parent().unwrap_or(std::path::Path::new("."));
    let mut errors = validate_directive_uniqueness(&directives, &file_path);
    errors.extend(validate_directive_pairing(&directives, &file_path));
    errors.extend(validate_thenchange_targets(
        &directives,
        parent,
        files,
        labels,
        &file_path,
    ));
    Some(FileReport {
        pairs: count(|d| matches!(d, Directive::IfChange { .. })),
        labels: count(|d| matches!(d, Directive::Label { .. })),
        errors,
    })
}

struct Scan {
    walked_count: usize,
    reports: Vec<(PathBuf, FileReport)>,
    refused_dirs: Vec<(PathBuf, String)>,
}

impl Scan {
    fn errors(&self) -> Vec<&str> {
        let mut errors: Vec<(&PathBuf, &str)> = self
            .refused_dirs
            .iter()
            .map(|(path, error)| (path, error.as_str()))
            .collect();
        for (path, report) in &self.reports {
            errors.extend(report.errors.iter().map(|error| (path, error.as_str())));
        }
        errors.sort_by_key(|(path, _)| *path);
        errors.into_iter().map(|(_, error)| error).collect()
    }

    fn print_summary(&self, error_count: usize) {
        let summaries: Vec<String> = self
            .reports
            .iter()
            .filter_map(|(path, report)| {
                Some(format!("  {}: {}", path.display(), report.summary()?))
            })
            .collect();
        eprintln!();
        if !summaries.is_empty() {
            eprintln!("{}", dim("Files with directives:"));
            for summary in summaries {
                eprintln!("{}", dim(&summary));
            }
            eprintln!();
        }

        let header = format!(
            "Scan summary: {} files walked ({} with directives), {}, {}",
            self.walked_count,
            self.reports.len(),
            counted(
                self.reports.iter().map(|(_, report)| report.pairs).sum(),
                "directive pair"
            ),
            counted(
                self.reports.iter().map(|(_, report)| report.labels).sum(),
                "label"
            ),
        );
        if error_count > 0 {
            let errors = format!(", {}", counted(error_count, "error"));
            eprintln!("{}{}", dim(&header), red(&errors));
            eprintln!();
        } else {
            eprintln!("{}", dim(&header));
        }
    }
}

fn scan_files(dir: &str, jobs: usize, debug: bool, files: &RepoFiles) -> Scan {
    let labels = TargetLabels::new(files);
    let walked_count = AtomicUsize::new(0);
    let reports: Mutex<Vec<(PathBuf, FileReport)>> = Mutex::default();
    let refused_dirs: Arc<Mutex<Vec<(PathBuf, String)>>> = Arc::default();

    let overrides = OverrideBuilder::new(dir)
        .add("!.git")
        .expect("valid glob")
        .build()
        .expect("valid overrides");
    let walker = WalkBuilder::new(dir)
        .hidden(false)
        .overrides(overrides)
        .filter_entry({
            let files = files.clone();
            let refused_dirs = Arc::clone(&refused_dirs);
            move |entry| {
                if !entry.file_type().is_some_and(|ft| ft.is_dir()) {
                    return true;
                }
                let Err(error) = files.check_ignore_files(entry.path()) else {
                    return true;
                };
                let refused = (entry.path().to_path_buf(), error);
                refused_dirs.lock().unwrap().push(refused);
                false
            }
        })
        .threads(jobs)
        .build_parallel();

    walker.run(|| {
        Box::new(|entry| {
            let is_file = |entry: &DirEntry| entry.file_type().is_some_and(|ft| ft.is_file());
            let Some(entry) = entry.ok().filter(is_file) else {
                return WalkState::Continue;
            };
            walked_count.fetch_add(1, Ordering::Relaxed);
            if debug {
                let line = format!("Scanning: {}", entry.path().display());
                eprintln!("{}", dim(&line));
            }
            if let Some(report) = check_file(entry.path(), files, &labels) {
                reports.lock().unwrap().push((entry.into_path(), report));
            }
            WalkState::Continue
        })
    });

    let mut reports = reports.into_inner().unwrap();
    reports.sort_unstable_by(|(a, _), (b, _)| a.cmp(b));
    let refused_dirs = std::mem::take(&mut *refused_dirs.lock().unwrap());
    Scan {
        walked_count: walked_count.into_inner(),
        reports,
        refused_dirs,
    }
}

fn run_scan(dir: &str, jobs: usize, verbose: bool, debug: bool, files: &RepoFiles) -> (i32, usize) {
    if let Err(error) = files.check_walk_root(std::path::Path::new(dir)) {
        eprintln!("{}", red(&error));
        return (1, 1);
    }
    let scan = scan_files(dir, jobs, debug, files);
    let errors = scan.errors();
    if verbose {
        scan.print_summary(errors.len());
    }
    for error in &errors {
        eprintln!("{}", red(error));
    }
    (i32::from(!errors.is_empty()), errors.len())
}

pub fn run_from_env() -> ! {
    let cli = Cli::parse();
    process::exit(run(cli));
}
