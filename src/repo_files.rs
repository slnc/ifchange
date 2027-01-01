use std::io;
use std::path::{Path, PathBuf};

use crate::engine::find_repo_root;
use crate::text::decode_source;

/// Refuses paths that lead out of the repository. Its content is untrusted in CI:
/// a link to `/dev/zero` would be read until memory runs out.
#[derive(Clone)]
pub(crate) struct RepoFiles {
    root: PathBuf,
    boundary: PathBuf,
}

impl RepoFiles {
    pub(crate) fn new(root: &Path) -> Self {
        Self::with_boundary(root, root)
    }

    pub(crate) fn with_boundary(root: &Path, boundary: &Path) -> Self {
        let mut boundary = boundary
            .canonicalize()
            .unwrap_or_else(|_| boundary.to_path_buf());
        // `.git` is a file in submodules and worktrees, which may refer to the
        // repository around them.
        while boundary.join(".git").is_file() {
            match boundary.parent().and_then(find_repo_root) {
                Some(outer) => boundary = outer,
                None => break,
            }
        }
        Self {
            root: root.to_path_buf(),
            boundary,
        }
    }

    pub(crate) fn path(&self, relative: &str) -> PathBuf {
        self.root.join(relative)
    }

    pub(crate) fn read(&self, path: &Path) -> io::Result<String> {
        let bytes = std::fs::read(self.resolve_file(path)?)?;
        Ok(decode_source(bytes).unwrap_or_default())
    }

    pub(crate) fn check_walk_root(&self, dir: &Path) -> Result<(), String> {
        match self.resolve(dir) {
            Ok(resolved) => resolved
                .ancestors()
                .try_for_each(|ancestor| self.check_ignore_files(ancestor)),
            Err(e) if e.kind() == io::ErrorKind::NotFound => Ok(()),
            Err(e) => Err(format!("error: {}: {}", dir.display(), e)),
        }
    }

    /// The walker opens these itself, following links, even in directories above the
    /// repository. Those may lead anywhere, but not to a device.
    pub(crate) fn check_ignore_files(&self, dir: &Path) -> Result<(), String> {
        for name in [".gitignore", ".ignore"] {
            let path = dir.join(name);
            if !path.is_symlink() {
                continue;
            }
            let resolved = if self.resolve(dir).is_ok() {
                self.resolve_file(&path)
            } else {
                regular_file(path.clone())
            };
            match resolved {
                Err(e) if e.kind() != io::ErrorKind::NotFound => {
                    return Err(format!("error: {}: {}", path.display(), e));
                }
                _ => {}
            }
        }
        Ok(())
    }

    pub(crate) fn relative<'a>(&self, resolved: &'a Path) -> &'a Path {
        resolved.strip_prefix(&self.boundary).unwrap_or(resolved)
    }

    fn resolve_file(&self, path: &Path) -> io::Result<PathBuf> {
        regular_file(self.resolve(path)?)
    }

    fn resolve(&self, path: &Path) -> io::Result<PathBuf> {
        let resolved = path.canonicalize()?;
        if !resolved.starts_with(&self.boundary) {
            return Err(io::Error::new(
                io::ErrorKind::PermissionDenied,
                "path leads outside the repository",
            ));
        }
        Ok(resolved)
    }
}

fn regular_file(path: PathBuf) -> io::Result<PathBuf> {
    if path.metadata()?.is_file() {
        Ok(path)
    } else {
        Err(io::Error::new(
            io::ErrorKind::InvalidInput,
            "not a regular file",
        ))
    }
}
