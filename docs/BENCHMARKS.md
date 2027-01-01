# Benchmarks

`just perf [base ref]` builds your checkout and the commit where it left the base ref (default `origin/main`), runs both on the same generated inputs and compares them. The Performance check does the same on every PR. Alternating the two binaries on one machine cancels out how fast that machine is.

## What we measure

| Case | Guards against |
|---|---|
| `scan_20k_files` | Slower directory walk or per-file cost. 1% of the files hold directives, as in real repos. |
| `scan_20k_files_cold`, `lint_2k_pairs_cold` | The same work slowing down when the files have to come from the disk, as on the first commit of the day. Linux only. |
| `scan_256mb_j1`, `_j8` | Slower search for directives, or holding more than one file per thread in memory. |
| `scan_registry_5000`, `_10000` | Time growing with the square of the files that point to labels of one shared file. |
| `lint_2k_pairs` | Slower lint of a large change: 2,200 files, 2,000 triggered guards. |
| `lint_5k_mixed` | Slower search for comments in 21 file types. The other cases only use Python files. |
| `lint_400k_removals` | More time or memory per diff line. Removed lines use the most memory, because their text is kept. |
| `lint_registry_2000`, `_4000` | The same quadratic growth when the shared file and everything that points to it change. |

The check fails if a case takes over 1.25x the time or 1.1x the memory of the base, or if doubling its input takes over 2.5x the time. Slowdowns below the limit pass, and can add up over many PRs. The long-term trend below shows that for lint, but nothing does for scan. Each case also states what `ifchange -v` must report, so a case that stops doing its work fails instead of getting faster. A binary that fails on a case also fails the check, so a case for something the base can't do yet has to land after the change that makes it work.

The cold cases remove the files and the binary from the disk cache before each run, which needs no root, and fail if nothing was read from the disk. The metadata of the files stays cached: git reads it for every tracked file before it runs a commit hook.

After each merge, two Criterion benchmarks of the lint engine (`just perf_criterion`) are published for the long-term trend (`just perf_history`). They gate nothing, because GitHub's machines differ by up to 2x.

## Compared with ifttt-lint

Being faster than [ebrevdo/ifttt-lint](https://github.com/ebrevdo/ifttt-lint) is why ifchange exists. `just perf_ifttt_lint` runs a pinned version of it (needs Node.js) on the same inputs. It isn't part of CI.

ifttt-lint 0.11.1 and ifchange in January 2027, on an idle Ryzen 9 9950X (16 cores, 32 threads) with an SSD:

| Case | ifttt-lint | ifchange | Faster | Memory | Memory efficiency |
|---|--:|--:|--:|--:|--:|
| `lint_2k_pairs` | 210 ms | 10 ms | 22x | 732 → 16 MB | 45x |
| `lint_2k_pairs_cold` | 217 ms | 16 ms | 14x | 727 → 15 MB | 48x |
| `lint_5k_mixed` | 358 ms | 20 ms | 18x | 882 → 23 MB | 38x |
| `lint_400k_removals` | 367 ms | 65 ms | 5.7x | 522 → 71 MB | 7.4x |
| `lint_registry_2000` | 333 ms | 10 ms | 33x | 712 → 14 MB | 51x |
| `scan_20k_files` | 151 ms | 14 ms | 11x | 509 → 7 MB | 69x |
| `scan_20k_files_cold` | 215 ms | 46 ms | 4.7x | 484 → 8 MB | 64x |
| `scan_256mb_j8` | 158 ms | 43 ms | 3.7x | 485 → 260 MB | 1.9x |

Lint of many files gains the most. The other ratios are lower because most of the time goes to work that both tools do fast:

- ifttt-lint's scan finds the files with directives with ripgrep, which is native code too.
- In the cold cases, both wait for the disk.
- `lint_400k_removals` mostly reads one diff.

The ratio also depends on the number of cores: lint of 5,000 files was 44x faster with 2 and 25x with 16, because ifttt-lint slows down more with fewer cores.

Its scan does less: it finds malformed directives and duplicate labels, but doesn't check that targets exist. In the cold cases Node.js and ifttt-lint itself stay cached, which favors ifttt-lint.

## What we don't measure, and why

| Left out | Reason |
|---|---|
| Lint time against repo size | It has no effect: with `--no-scan` only changed files and their targets are read. The same diff took 3.6 ms in Chromium and in a repo with 15 files. |
| Directory targets | Each one goes through all changed files: 4,000 of them with 4,000 changed files take 0.05 s. |
