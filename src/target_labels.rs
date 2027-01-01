use std::collections::{BTreeSet, HashMap};
use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex, OnceLock};

use crate::directive::{collect_label_names, list_labels, parse_directives_from_content};
use crate::repo_files::RepoFiles;

type Labels = Result<BTreeSet<String>, String>;

pub(crate) struct TargetLabels<'a> {
    files: &'a RepoFiles,
    cache: Mutex<HashMap<PathBuf, Arc<OnceLock<Labels>>>>,
}

impl<'a> TargetLabels<'a> {
    pub(crate) fn new(files: &'a RepoFiles) -> Self {
        Self {
            files,
            cache: Mutex::default(),
        }
    }

    pub(crate) fn check(&self, path: &Path, target: &str, label: &str) -> Result<(), String> {
        let path = with_real_parent(path).map_err(|e| format!("failed to read '{target}': {e}"))?;
        let labels = Arc::clone(self.cache.lock().unwrap().entry(path.clone()).or_default());
        let labels = labels
            .get_or_init(|| self.load(&path))
            .as_ref()
            .map_err(|e| format!("failed to check '{target}': {e}"))?;
        if labels.contains(label) {
            return Ok(());
        }
        let available = list_labels(labels.iter().map(String::as_str));
        Err(format!(
            "label '{label}' not found in '{target}' (available: {available})"
        ))
    }

    fn load(&self, path: &Path) -> Labels {
        let content = self.files.read(path).map_err(|e| e.to_string())?;
        let shown = self.files.relative(path).to_string_lossy();
        let directives =
            parse_directives_from_content(&content, &shown).map_err(|e| e.to_string())?;
        Ok(collect_label_names(&directives)
            .into_iter()
            .map(str::to_owned)
            .collect())
    }
}

/// Keeps the name of a link: it decides the comment syntax, and may differ from its
/// file's.
fn with_real_parent(path: &Path) -> std::io::Result<PathBuf> {
    let parent = path.parent().unwrap_or(path).canonicalize()?;
    Ok(parent.join(path.file_name().unwrap_or_default()))
}
