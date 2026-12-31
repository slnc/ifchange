#!/usr/bin/env bash
set -euo pipefail

compare=$(dirname "$0")/compare.sh
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
unset GITHUB_STEP_SUMMARY

# Median 50, although the last run took 25.
echo 'window.BENCHMARK_DATA = {"entries":{"Benchmark":[
  {"benches":[{"name":"scan","value":1}]},
  {"benches":[{"name":"scan","value":5000}]},
  {"benches":[{"name":"scan","value":5200}]},
  {"benches":[{"name":"scan","value":2500}]}]}}' >"$tmp/data.js"

while IFS='|' read -r want_rc result want; do
    rc=0
    echo "$result" >"$tmp/out"
    out=$(RUNS=3 "$compare" "$tmp/out" "$tmp/data.js" 2>&1) || rc=$?
    [[ $rc == "$want_rc" && $out == *"$want"* ]] || { echo "FAIL: '$result' gave $rc: $out" >&2; exit 1; }
done <<'CASES'
0|test scan ... bench:   5,300 ns/iter (+/- 1)|ok
0|test scan ... bench:   8,700 ns/iter (+/- 1)|1.74
1|test scan ... bench:   8,800 ns/iter (+/- 1)|SLOWER
0|test other ... bench:   9,999 ns/iter (+/- 1)|new
2|error: could not compile|no benchmark results
CASES
echo 'test scan ... bench:   5,000 ns/iter (+/- 1)' >"$tmp/out"
for bad in '' 'window.BENCHMARK_DATA = ' 'window.BENCHMARK_DATA = {"entries":{"Benchmark":[]}}' '<html>'; do
    echo "$bad" >"$tmp/data.js"
    if "$compare" "$tmp/out" "$tmp/data.js" >/dev/null 2>&1; then echo "FAIL: accepted history '$bad'" >&2; exit 1; fi
done
echo "compare.sh: OK"
