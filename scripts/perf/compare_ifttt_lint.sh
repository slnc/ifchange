#!/usr/bin/env bash
# Compares this checkout with https://github.com/ebrevdo/ifttt-lint
set -euo pipefail

version=0.11.1
cd "$(git rev-parse --show-toplevel)"
target=${CARGO_TARGET_DIR:-$PWD/target}/perf
package=$target/ifttt-lint-$version
wrapper=$package/ifttt-lint

npm install --silent --no-audit --no-fund --no-save --prefix "$package" "ifttt-lint@$version"
cat >"$wrapper" <<EOF
#!/bin/sh
case "\$1" in
    --no-scan) exec node "$package/node_modules/ifttt-lint/dist/main.js" "\$2" ;;
    --no-lint) exec node "$package/node_modules/ifttt-lint/dist/main.js" --scan . ;;
esac
exit 2
EOF
chmod +x "$wrapper"

export CARGO_TARGET_DIR=$target/head
cargo build --quiet --release
cargo bench --quiet --profile dev --bench compare -- "$wrapper" "$CARGO_TARGET_DIR/release/ifchange" \
    scan_20k_files scan_20k_files_cold scan_256mb_j8 \
    lint_2k_pairs lint_2k_pairs_cold lint_5k_mixed lint_400k_removals lint_registry_2000
