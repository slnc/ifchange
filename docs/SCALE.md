# Scale limits

ifchange has no fixed limits on repo, file or diff size. What runs out first is memory, on very large diffs.

Scan checks the directives in all files of a repo. Lint checks a diff: if the code in a guard (an `IfChange`/`ThenChange` pair) changed, its targets must change too.

## What grows with what

| | Grows with | Doesn't depend on |
|---|---|---|
| Lint time | Size of the diff, and of the changed files and their targets | Size of the repo |
| Lint memory | Size of the diff and its number of lines: about 2x the size for large real diffs, 5x for only removals of 35-character lines, and 45x for lines of one character. Plus the largest changed files, one per thread | Size of the repo |
| Scan time | Number of files, their total size, and number of guards | Size of a shared target times the guards that point to it |
| Scan memory | Number of threads times the size of the largest files | Size of the repo |

By default ifchange scans and lints, also in the pre-commit hook that we ship. In a large repo the scan takes most of the time. With `--no-scan`, a small diff takes a few milliseconds in a repo of any size.

## Linux and Chromium

| Input | Time | Peak memory |
|---|--:|--:|
| Scan Linux (98,000 files, 1.9 GB), 1 thread | 1.24 s | 44 MB |
| 8 threads | 0.19 s | 123 MB |
| 32 threads | 0.12 s | 296 MB |
| Scan Chromium (527,000 files, 5.7 GB), 1 thread | 4.02 s | 43 MB |
| 8 threads | 0.58 s | 112 MB |
| 32 threads | 0.32 s | 240 MB |
| Lint 1,000 Chromium commits (18 MB diff) | 0.08 s | 94 MB |
| Lint 10,000 Chromium commits (179 MB diff) | 0.62 s | 345 MB |
| Lint Linux from v7.4 (80 MB diff) | 0.30 s | 176 MB |
| Lint Linux from v6.0 (944 MB diff) | 2.78 s | 2,017 MB |

Median time and highest memory of at least 10 runs on an idle Ryzen 9 9950X (16 cores, 32 threads) with the files in the disk cache, in January 2027. The first scan after a reboot also has to read the files from disk. `git diff` isn't included.

`just scale <dir>` repeats this on the same commits. It is only for running by hand, for example to evaluate a change to how ifchange lists files: it needs 12 GB of disk for the repos and diffs, and doesn't run in CI or releases. To catch regressions, see [Benchmarks](BENCHMARKS.md).

## Known limits

- **Diffs are read whole.** Plan for 5 bytes of memory per byte of diff, and 50 if most lines have only a few characters, as in generated data. Splitting one by path isn't a way out, because guards whose target is in another part would be reported.
- **Files are read whole**, one per thread. Lower `--jobs` if a repo has files of hundreds of MB that git doesn't ignore. A file with directives can take many times its size if it consists mostly of short comments.
- **Directory targets** go through all changed files, so time grows with their number times the number of changed files: 4,000 of each take 0.05 s.
- **References to labels in the same file** (`#label`) go through all directives of the file: a scan of 40,000 of each takes 1.1 s.
- **Errors about unknown labels** list all labels of the target, so thousands of them about a file with thousands of labels print hundreds of MB.
- **Threads.** `--jobs` stops at 256, because more threads only wait for each other.
- **Encodings.** UTF-16 files are skipped as binary. In other encodings only ASCII text is read reliably, so directives in Shift-JIS or GBK files may be missed. See [Encoding](DIRECTIVES.md#encoding).
- **Chromium's labels** are written `path:label` and not `path#label`, so ifchange reports them as missing files. That affects the errors, not these times.
