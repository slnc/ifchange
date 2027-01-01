use std::collections::{HashMap, HashSet};
use std::ops::Range;

use super::{ChangedFileOutcome, FileIndex, Pair, TargetLoad};
use crate::directive::{
    looks_like_directive, parse_directives_from_content, validate_directive_uniqueness,
    DirectiveParseError,
};
use crate::engine::resolve::{resolve_target_path, split_target_label};
use crate::model::{Directive, FileChanges, LineRange};
use crate::repo_files::RepoFiles;

/// Per-file changed line data using new-file coordinates only.
#[derive(Debug)]
pub(super) struct ChangedLines {
    /// New-file lines where additions occurred (exact positions).
    pub(super) addition_lines: Vec<usize>,
    /// Ordered removed-line contents grouped by new-file gap position.
    /// Each entry maps a gap position to the list of removed line texts in
    /// old-file order.  Combined with a directive-detection function this lets
    /// boundary checks determine which side of a directive rewrite a deletion
    /// came from (before the block vs inside the block).
    pub(super) removal_line_details: HashMap<usize, Vec<String>>,
    /// Sorted, for binary search.
    pub(super) all_lines: Vec<usize>,
}

fn has_line_in(sorted_lines: &[usize], range: Range<usize>) -> bool {
    sorted_lines
        .get(sorted_lines.partition_point(|&line| line < range.start))
        .is_some_and(|&line| line < range.end)
}

impl ChangedLines {
    pub(super) fn any_in(&self, range: &LineRange) -> bool {
        has_line_in(&self.all_lines, range.start_line..range.end_line + 1)
    }

    pub(super) fn triggers_pair(&self, p: &Pair) -> bool {
        // Directive edits are metadata. Deletions use new-file gap positions,
        // so a boundary rewrite can collapse both inside and outside removals
        // onto the same line; their old-file order determines which side changed.
        let replaced = |line| self.addition_lines.binary_search(&line).is_ok();
        let body = p.if_line + 1..p.then_line;
        has_line_in(&self.all_lines, body)
            || (replaced(p.if_line)
                && self.removal_count_at(p.if_line) > 1
                && self.has_content_removal_after_directive(p.if_line))
            || match self.removal_count_at(p.then_line) {
                0 => false,
                removed if replaced(p.then_line) => {
                    removed > 1 && self.has_content_removal_before_directive(p.then_line)
                }
                _ => true,
            }
    }

    /// How many raw removal lines map to the given gap position.
    pub(super) fn removal_count_at(&self, pos: usize) -> usize {
        self.removal_line_details.get(&pos).map_or(0, |v| v.len())
    }

    /// Were any non-directive lines removed on the **inside** of the block
    /// at the `if_line` boundary?
    ///
    /// Removals at `if_line` are in old-file order.  The IfChange directive
    /// is among them.  Lines removed *after* the last directive in the
    /// sequence were below the IfChange in the old file — i.e. inside the
    /// block.  Lines before it were above (outside the block).
    pub(super) fn has_content_removal_after_directive(&self, pos: usize) -> bool {
        let details = match self.removal_line_details.get(&pos) {
            Some(d) => d,
            None => return false,
        };
        // Find the last directive in the sequence.
        let last_directive_idx = details.iter().rposition(|text| looks_like_directive(text));
        match last_directive_idx {
            Some(idx) => {
                // Any non-directive line after the last directive is content
                // from inside the block.
                details[idx + 1..]
                    .iter()
                    .any(|text| !looks_like_directive(text))
            }
            None => {
                // No directive found among removals — all are content.
                // This shouldn't happen when a directive is being rewritten,
                // but treat it conservatively as content.
                !details.is_empty()
            }
        }
    }

    /// Were any non-directive lines removed on the **inside** of the block
    /// at the `then_line` boundary?
    ///
    /// Symmetric to `has_content_removal_after_directive` but for the bottom
    /// of the block.  Content inside the block is *above* the ThenChange
    /// directive, so we look for non-directive removals *before* the first
    /// directive in the sequence.
    pub(super) fn has_content_removal_before_directive(&self, pos: usize) -> bool {
        let details = match self.removal_line_details.get(&pos) {
            Some(d) => d,
            None => return false,
        };
        let first_directive_idx = details.iter().position(|text| looks_like_directive(text));
        match first_directive_idx {
            Some(idx) => {
                // Any non-directive line before the first directive is content
                // from inside the block.
                details[..idx]
                    .iter()
                    .any(|text| !looks_like_directive(text))
            }
            None => {
                // No directive found — all are content.
                !details.is_empty()
            }
        }
    }
}

pub(super) fn build_changed_lines_map(
    changed_files_map: &HashMap<String, FileChanges>,
) -> HashMap<String, ChangedLines> {
    changed_files_map
        .iter()
        .map(|(file, changes)| {
            let mut addition_lines: Vec<usize> =
                changes.addition_new_lines.iter().copied().collect();
            addition_lines.sort_unstable();
            addition_lines.dedup();

            let mut removal_line_details: HashMap<usize, Vec<String>> = HashMap::new();
            for (line, content) in &changes.removal_new_lines {
                removal_line_details
                    .entry(*line)
                    .or_default()
                    .push(content.clone());
            }

            let mut all_lines = addition_lines.clone();
            all_lines.extend(removal_line_details.keys());
            all_lines.sort_unstable();
            all_lines.dedup();

            (
                file.clone(),
                ChangedLines {
                    addition_lines,
                    removal_line_details,
                    all_lines,
                },
            )
        })
        .collect()
}

/// Identify added guards that do not replace an old guard. Reconstructing the
/// preimage keeps comment and string parsing identical to normal file parsing.
fn new_ifchange_lines(
    file: &str,
    content: &str,
    changes: &FileChanges,
    directives: &[Directive],
    pairs: &[Pair],
    changed_lines: &ChangedLines,
) -> HashSet<usize> {
    let added = &changes.addition_new_lines;
    if !pairs
        .iter()
        .any(|p| added.contains(&p.if_line) && changed_lines.triggers_pair(p))
    {
        return HashSet::new();
    }
    let mut removals: HashMap<usize, Vec<&str>> = HashMap::new();
    for (line, text) in &changes.removal_new_lines {
        removals.entry(*line).or_default().push(text);
    }
    let lines: Vec<_> = content.lines().collect();
    let mut old_content = String::new();
    let mut old_gaps = Vec::new();
    for line in 1..=lines.len() + 1 {
        if let Some(removed) = removals.get(&line) {
            for text in removed {
                old_content.push_str(text);
                old_content.push('\n');
                old_gaps.push(line);
            }
        }
        if line <= lines.len() && !added.contains(&line) {
            old_content.push_str(lines[line - 1]);
            old_content.push('\n');
            old_gaps.push(line);
        }
    }
    let Ok(old_directives) = parse_directives_from_content(&old_content, file) else {
        // An invalid preimage must not disable existing enforcement.
        return HashSet::new();
    };
    let old_if_gaps: HashSet<_> = old_directives
        .iter()
        .filter_map(|d| match d {
            Directive::IfChange { line, .. } => old_gaps.get(line - 1).copied(),
            _ => None,
        })
        .collect();
    let mut added_lines: Vec<_> = added.iter().copied().collect();
    added_lines.sort_unstable();
    let mut added_ranges: Vec<(usize, usize)> = Vec::new();
    for line in added_lines {
        if let Some((_, end)) = added_ranges.last_mut() {
            if line == *end + 1 {
                *end = line;
                continue;
            }
        }
        added_ranges.push((line, line));
    }
    // A replacement can insert lines before its old guard. Retain enforcement
    // for every guard in the same added run to avoid ambiguous matching.
    let replacement_ranges: HashSet<_> = old_if_gaps
        .iter()
        .filter_map(|gap| {
            let index = added_ranges.partition_point(|(_, end)| end < gap);
            added_ranges
                .get(index)
                .filter(|(start, _)| start <= gap)
                .map(|_| index)
        })
        .collect();
    directives
        .iter()
        .filter_map(|d| {
            let Directive::IfChange { line, .. } = d else {
                return None;
            };
            if !added.contains(line) {
                return None;
            }
            let index = added_ranges.partition_point(|(_, end)| end < line);
            (!replacement_ranges.contains(&index)).then_some(*line)
        })
        .collect()
}

/// Returns `None` for a link: its diff holds the path it points to, not lines of
/// the target.
pub(super) fn index_changed_file(
    files: &RepoFiles,
    file: &str,
    changes: &FileChanges,
    changed_lines: &ChangedLines,
) -> Result<Option<ChangedFileOutcome>, String> {
    let path = files.path(file);
    if path.is_symlink() {
        return Ok(None);
    }
    if file.contains(char::REPLACEMENT_CHARACTER) && !path.exists() {
        return Err(format!(
            "error: {file}: file name is not valid UTF-8, so its directives cannot be checked; skip it with --ignore and a glob"
        ));
    }
    let display_path = path.to_string_lossy();
    let content = if path.is_file() {
        files.read(&path).map_err(|source| {
            DirectiveParseError::ReadFile {
                path: display_path.to_string(),
                source,
            }
            .to_string()
        })?
    } else {
        String::new()
    };
    let directives =
        parse_directives_from_content(&content, &display_path).map_err(|e| e.to_string())?;
    let uniqueness_errors = validate_directive_uniqueness(&directives, file);
    let (mut pairs, orphan_then, orphan_if) = build_pairs(file, &directives);
    let new_guards = new_ifchange_lines(
        &display_path,
        &content,
        changes,
        &directives,
        &pairs,
        changed_lines,
    );
    pairs.retain(|pair| !new_guards.contains(&pair.if_line));

    Ok(Some(ChangedFileOutcome {
        index: FileIndex {
            pairs,
            label_ranges: build_label_ranges(&directives),
        },
        orphan_then,
        orphan_if,
        uniqueness_errors,
    }))
}

pub(super) fn index_target_file(files: &RepoFiles, file: &str) -> TargetLoad {
    let path = files.path(file);
    let content = match files.read(&path) {
        Ok(content) => content,
        Err(_) if path.exists() => String::new(),
        Err(_) => return TargetLoad::MissingOrInvalid,
    };
    let Ok(directives) = parse_directives_from_content(&content, &path.to_string_lossy()) else {
        return TargetLoad::MissingOrInvalid;
    };

    let uniqueness_errors = validate_directive_uniqueness(&directives, file);
    TargetLoad::Parsed {
        index: FileIndex {
            pairs: Vec::new(),
            label_ranges: build_label_ranges(&directives),
        },
        uniqueness_errors,
    }
}

type OrphanThen = Vec<(usize, String)>;
type OrphanIf = Vec<(usize, Option<String>)>;

fn build_pairs(file: &str, directives: &[Directive]) -> (Vec<Pair>, OrphanThen, OrphanIf) {
    let mut pairs = Vec::new();
    let mut orphan_then = Vec::new();
    let mut orphan_if = Vec::new();

    let mut current_if: Option<(usize, Option<String>)> = None;
    let mut saw_then = false;

    for d in directives {
        match d {
            Directive::IfChange { line, label } => {
                if let Some((prev_line, prev_label)) = current_if.take() {
                    if !saw_then {
                        orphan_if.push((prev_line, prev_label));
                    }
                }
                current_if = Some((*line, label.clone()));
                saw_then = false;
            }
            Directive::ThenChange { line, target } => {
                if let Some((if_line, ref if_label)) = current_if {
                    let (target_name, target_label) = split_target_label(target);
                    let then_target_path = resolve_target_path(file, target_name);
                    let is_dir_target = then_target_path.ends_with('/');
                    pairs.push(Pair {
                        file: file.to_string(),
                        if_line,
                        if_label: if_label.clone(),
                        then_target: target.clone(),
                        then_target_path,
                        then_target_label: target_label.map(str::to_string),
                        then_line: *line,
                        is_dir_target,
                    });
                    saw_then = true;
                } else {
                    orphan_then.push((*line, target.clone()));
                }
            }
            _ => {}
        }
    }

    if let Some((prev_line, prev_label)) = current_if.take() {
        if !saw_then {
            orphan_if.push((prev_line, prev_label));
        }
    }

    (pairs, orphan_then, orphan_if)
}

fn build_label_ranges(directives: &[Directive]) -> HashMap<String, LineRange> {
    let mut ranges = HashMap::new();
    let mut pending: Vec<(String, usize)> = Vec::new();
    let mut active_if_label: Option<(String, usize)> = None;

    for d in directives {
        match d {
            Directive::Label { line, name } => {
                pending.push((name.clone(), line + 1));
            }
            Directive::EndLabel { line } => {
                if let Some((name, start)) = pending.pop() {
                    ranges.insert(
                        name,
                        LineRange {
                            start_line: start,
                            end_line: line.saturating_sub(1),
                        },
                    );
                }
            }
            Directive::IfChange { line, label } => {
                if let Some((name, start)) = active_if_label.take() {
                    ranges.entry(name).or_insert_with(|| {
                        let end = start.max(line.saturating_sub(1));
                        LineRange {
                            start_line: start,
                            end_line: end,
                        }
                    });
                }
                active_if_label = label.as_ref().map(|l| (l.clone(), line + 1));
            }
            Directive::ThenChange { line, .. } => {
                if let Some((name, start)) = active_if_label.take() {
                    ranges.entry(name).or_insert_with(|| {
                        let end = start.max(line.saturating_sub(1));
                        LineRange {
                            start_line: start,
                            end_line: end,
                        }
                    });
                }
            }
        }
    }

    if let Some((name, start)) = active_if_label.take() {
        ranges.entry(name).or_insert(LineRange {
            start_line: start,
            end_line: start,
        });
    }

    ranges
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::collections::HashSet;

    #[test]
    fn build_changed_lines_map_dedups() {
        let map = HashMap::from([(
            "a.ts".to_string(),
            FileChanges {
                added_lines: HashSet::from([2, 3]),
                removed_lines: HashSet::from([3]),
                addition_new_lines: HashSet::from([2, 3]),
                removal_new_lines: vec![(2, "old content".to_string())],
                ..FileChanges::default()
            },
        )]);
        let result = build_changed_lines_map(&map);
        assert_eq!(result["a.ts"].all_lines, vec![2, 3]);
        assert_eq!(result["a.ts"].addition_lines, vec![2, 3]);
    }

    #[test]
    fn has_line_in_finds_only_lines_of_the_range() {
        for (range, want) in [
            (1..3, true),
            (2..2, false),
            (3..9, false),
            (4..7, false),
            (9..10, true),
            (10..12, false),
        ] {
            assert_eq!(has_line_in(&[2, 9], range.clone()), want, "{range:?}");
        }
    }

    #[test]
    fn has_content_removal_after_directive_basic() {
        let map = HashMap::from([(
            "a.py".to_string(),
            FileChanges {
                added_lines: HashSet::from([1]),
                removed_lines: HashSet::from([1, 2]),
                addition_new_lines: HashSet::from([1]),
                removal_new_lines: vec![
                    (1, "# LINT.IfChange".to_string()),
                    (1, "inside content".to_string()),
                ],
                ..FileChanges::default()
            },
        )]);
        let result = build_changed_lines_map(&map);
        let cl = &result["a.py"];
        // Content after the directive -> inside block
        assert!(cl.has_content_removal_after_directive(1));
        // No content before the directive -> not inside block (for then_line check)
        assert!(!cl.has_content_removal_before_directive(1));
    }

    #[test]
    fn has_content_removal_before_directive_basic() {
        let map = HashMap::from([(
            "a.py".to_string(),
            FileChanges {
                added_lines: HashSet::from([3]),
                removed_lines: HashSet::from([2, 3]),
                addition_new_lines: HashSet::from([3]),
                removal_new_lines: vec![
                    (3, "inside content".to_string()),
                    (3, "# LINT.ThenChange(\"old.py\")".to_string()),
                ],
                ..FileChanges::default()
            },
        )]);
        let result = build_changed_lines_map(&map);
        let cl = &result["a.py"];
        // Content before the directive -> inside block
        assert!(cl.has_content_removal_before_directive(3));
        // No content after the directive -> not inside block (for if_line check)
        assert!(!cl.has_content_removal_after_directive(3));
    }

    #[test]
    fn outside_deletion_at_if_boundary_not_detected_as_inside() {
        // "-before / -# LINT.IfChange / +# LINT.IfChange(x)"
        // The "before" line is outside the block, so has_content_removal_after_directive
        // should return false (content is before the directive, not after).
        let map = HashMap::from([(
            "a.py".to_string(),
            FileChanges {
                added_lines: HashSet::from([1]),
                removed_lines: HashSet::from([1, 2]),
                addition_new_lines: HashSet::from([1]),
                removal_new_lines: vec![
                    (1, "before".to_string()),
                    (1, "# LINT.IfChange".to_string()),
                ],
                ..FileChanges::default()
            },
        )]);
        let result = build_changed_lines_map(&map);
        let cl = &result["a.py"];
        assert!(
            !cl.has_content_removal_after_directive(1),
            "deletion before IfChange should not be detected as inside-block content"
        );
    }

    #[test]
    fn outside_deletion_at_then_boundary_not_detected_as_inside() {
        // "-# LINT.ThenChange / -after / +# LINT.ThenChange(new)"
        // The "after" line is outside the block, so has_content_removal_before_directive
        // should return false (content is after the directive, not before).
        let map = HashMap::from([(
            "a.py".to_string(),
            FileChanges {
                added_lines: HashSet::from([3]),
                removed_lines: HashSet::from([3, 4]),
                addition_new_lines: HashSet::from([3]),
                removal_new_lines: vec![
                    (3, "# LINT.ThenChange(\"old.py\")".to_string()),
                    (3, "after".to_string()),
                ],
                ..FileChanges::default()
            },
        )]);
        let result = build_changed_lines_map(&map);
        let cl = &result["a.py"];
        assert!(
            !cl.has_content_removal_before_directive(3),
            "deletion after ThenChange should not be detected as inside-block content"
        );
    }
}
