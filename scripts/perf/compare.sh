#!/usr/bin/env bash
# Usage: compare.sh <bencher output> <data.js of the gh-pages branch>
# Fails if a benchmark takes MAX_RATIO times the median of the last RUNS runs on
# main. CI machines differ by up to 2x, so a single run is no baseline.
set -euo pipefail

results=$(sed -nE 's/^test ([^ ]+) \.\.\. bench: +([0-9,]+) ns\/iter.*/\1 \2/p' "$1" | tr -d ,)
[[ -n $results ]] || { echo "no benchmark results in $1" >&2; exit 2; }

report=$(sed 's/^window.BENCHMARK_DATA = //' "$2" | jq -rn --arg results "$results" \
    --argjson runs "${RUNS:-10}" --argjson max "${MAX_RATIO:-1.75}" '
    def median: sort | if length % 2 == 1 then .[length / 2 | floor]
        else (.[length / 2 - 1] + .[length / 2]) / 2 end;
    def ms: . / 1e4 | round / 100;
    (input | .entries.Benchmark[-$runs:]) as $history
    | if ($history | length) == 0 then error("no history") else . end
    | "| Benchmark | Now (ms) | Median on main (ms) | Ratio | |", "|---|---|---|---|---|",
      ($results | split("\n")[] | split(" ") | .[0] as $name | (.[1] | tonumber) as $now
        | [$history[].benches[] | select(.name == $name) | .value] as $past
        | if $past == [] then "| \($name) | \($now | ms) | - | - | new |"
          else ($past | median) as $median | ($now / $median) as $ratio
            | "| \($name) | \($now | ms) | \($median | ms) | \($ratio * 100 | round / 100) | \(if $ratio > $max then "SLOWER" else "ok" end) |"
          end)')
echo "$report"
[[ -z ${GITHUB_STEP_SUMMARY:-} ]] || echo "$report" >>"$GITHUB_STEP_SUMMARY"
if grep -q 'SLOWER |$' <<<"$report"; then
    echo "::error::Slower than ${MAX_RATIO:-1.75}x the median of the last ${RUNS:-10} runs on main"
    exit 1
fi
