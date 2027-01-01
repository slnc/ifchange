# Examples

Ready-to-copy setup snippets for projects that use `ifchange`.

<!-- LINT.IfChange("action") -->
## GitHub Action (recommended)

The simplest way to add ifchange to your CI:

```yaml
- uses: slnc/ifchange@v1
```

See [`workflows/ifchange.yml`](workflows/ifchange.yml) for a complete workflow file.

| Input | Description | Default |
|-------|-------------|---------|
| `version` | Release tag to install (e.g. `v1.0.0`). Empty means latest. | latest |
| `args` | Extra arguments passed to ifchange | |
| `diff` | Path to a pre-built diff file. If empty, the action generates one. | |
| `token` | GitHub token for downloading release assets | `github.token` |
<!-- LINT.ThenChange("../action.yml#inputs") -->

## Pre-commit hook

Copy the local Git hook to lint staged changes before each commit:

- `hooks/pre-commit.ifchange.sh`

Or use `pre-commit` directly from this repo:

<!-- x-release-please-start-version -->
```yaml
repos:
  - repo: https://github.com/slnc/ifchange
    rev: v0.3.4
    hooks:
      - id: ifchange
```
<!-- x-release-please-end -->

If you do not want a Rust toolchain, use:

<!-- x-release-please-start-version -->
```yaml
repos:
  - repo: https://github.com/slnc/ifchange
    rev: v0.3.4
    hooks:
      - id: ifchange-pypi
```
<!-- x-release-please-end -->

Use `ifchange` for the fastest runtime path; use `ifchange-pypi` for easiest setup.

## What runs by default

Every invocation runs both **directive syntax checking** (validates structure across the repo) and **diff-based linting** (validates cross-file dependencies). Use `--no-scan` or `--no-lint` to skip either phase.
