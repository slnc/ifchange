# Benchmarks

`just perf [base ref]` builds your checkout and the commit where it left the base ref (default `origin/main`), runs both on the same generated inputs and compares them. The Performance check does the same on every PR. Alternating the two binaries on one machine cancels out how fast that machine is.

## What we measure

| Case | Guards against |
|---|---|
| `scan_20k_files` | Slower directory walk or per-file cost. 1% of the files hold directives, as in real repos. |
| `scan_256mb_j1`, `_j8` | Slower search for directives, or holding more than one file per thread in memory. |
| `scan_registry_300`, `_600` | Time growing with the square of the files that point to labels of one shared file. |
| `lint_2k_pairs` | Slower lint of a large change: 2,200 files, 2,000 triggered guards. |
| `lint_400k_removals` | More time or memory per diff line. Removed lines use the most memory, because their text is kept. |
| `lint_registry_1000`, `_2000` | The same quadratic growth when the shared file and everything that points to it change. |

The check fails if a case takes over 1.25x the time or 1.1x the memory of the base, or if doubling its input takes over 2.5x the time. Slowdowns below the limit pass, and can add up over many PRs. The long-term trend below shows that for lint, but nothing does for scan. Each case also states what `ifchange -v` must report, so a case that stops doing its work fails instead of getting faster. A binary that fails on a case also fails the check, so a case for something the base can't do yet has to land after the change that makes it work.

Memory below 25 MB shows as `<25`, and growth up to there goes unnoticed: the script itself uses about 20 MB, and Linux carries it over to the processes it starts.

After each merge, two Criterion benchmarks of the lint engine (`just perf_criterion`) are published for the long-term trend (`just perf_history`). They gate nothing, because GitHub's machines differ by up to 2x.

## What we don't measure, and why

| Left out | Reason |
|---|---|
| Lint time against repo size | It has no effect: with `--no-scan` only changed files and their targets are read. The same diff took 2.6 ms in Chromium and in a repo with 15 files. |
| Many guards in one file | Quadratic, but a diff that edits 32,000 guards of one file takes 1.4 s. |
| Directory targets | Each one goes through all changed files: 4,000 of them with 4,000 changed files take less than 0.3 s. |
| Cold disk cache | Measures the disk. |
| `git diff` | Not ours, though it usually takes longer than lint on large diffs. |
| Other tools | A comparison is out of date with their next release. |
