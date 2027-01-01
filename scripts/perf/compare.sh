#!/usr/bin/env bash
# Usage: compare.sh [base ref]
set -euo pipefail

base=$(git merge-base "${1:-origin/main}" HEAD)
cd "$(git rev-parse --show-toplevel)"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
target=${CARGO_TARGET_DIR:-$PWD/target}/perf

# Cargo detects changes by mtime: with a shared target directory, or the commit's
# old mtimes (no -m), it would reuse a stale build.
mkdir "$tmp/src"
git archive "$base" | tar -xm -C "$tmp/src"
CARGO_TARGET_DIR=$target/base cargo build --quiet --release --manifest-path "$tmp/src/Cargo.toml" &
CARGO_TARGET_DIR=$target/head cargo build --quiet --release
wait $!

CARGO_TARGET_DIR=$target/head cargo bench --quiet --profile dev --bench compare -- "$target/base/release/ifchange" "$target/head/release/ifchange"
