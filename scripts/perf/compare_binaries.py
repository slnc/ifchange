#!/usr/bin/env python3
"""Usage: compare_binaries.py BASE HEAD"""

import os
import subprocess
import sys
import tempfile
import time
from dataclasses import dataclass
from pathlib import Path
from statistics import median
from typing import Callable, Optional

MAX_TIME_RATIO = 1.25
MAX_MEMORY_RATIO = 1.10
MAX_GROWTH = 2.5
MEMORY_FLOOR = 25
KNOWN_QUADRATIC = {"scan_registry", "lint_registry"}

MIN_RUNS, MAX_RUNS = 7, 40
SECONDS_PER_CASE = 3
CODE = "value = 'some ordinary source code'\n"


@dataclass(frozen=True)
class Case:
    name: str
    write_input: Callable[[Path], list[str]]
    expected_output: str
    half_size_case: Optional[str] = None


@dataclass(frozen=True)
class Sample:
    seconds: float
    megabytes: float


@dataclass(frozen=True)
class Result:
    base: Sample
    head: Sample
    growth: Optional[float] = None


def guarded(target: str, body: str) -> str:
    return f"# LINT.IfChange\n{body}# LINT.ThenChange({target})\n"


def registry(size: int) -> str:
    return "".join(
        f"# LINT.Label(l{i})\nv{i} = 1\n# LINT.EndLabel\n" for i in range(size)
    )


def diff_changing_values(path: str, text: str) -> str:
    hunks = "".join(
        f"@@ -{number} +{number} @@\n-{line}0\n+{line}\n"
        for number, line in enumerate(text.splitlines(), 1)
        if line.startswith("v") and line.endswith("= 1")
    )
    return f"--- a/{path}\n+++ b/{path}\n{hunks}"


def write(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)


def scan_files(repo: Path) -> list[str]:
    for i in range(20_000):
        text = CODE * 10
        if i % 100 == 0:
            text += guarded("/d1/f1.py", "v = 1\n")
        write(repo / f"d{i % 200}/f{i}.py", text)
    return ["--no-lint"]


def scan_large(repo: Path, jobs: int) -> list[str]:
    for i in range(8):
        with open(repo / f"f{i}.py", "w") as file:
            for _ in range(32):
                file.write(CODE * (2**20 // len(CODE)))
            if i == 0:
                file.write(guarded("/f1.py", "v = 1\n"))
    return ["--no-lint", "-j", str(jobs)]


def scan_registry(repo: Path, size: int) -> list[str]:
    write(repo / "registry.py", registry(size))
    for i in range(size):
        write(repo / f"s{i}.py", guarded(f"/registry.py#l{i}", "v = 1\n"))
    return ["--no-lint"]


def lint_registry(repo: Path, size: int) -> list[str]:
    scan_registry(repo, size)
    with open(repo / "p.diff", "w") as diff:
        for path in repo.glob("*.py"):
            diff.write(diff_changing_values(path.name, path.read_text()))
    return ["--no-scan", "p.diff"]


def lint_pairs(repo: Path) -> list[str]:
    with open(repo / "p.diff", "w") as diff:
        for i in range(200):
            text = registry(10)
            write(repo / f"targets/t{i}.py", text)
            diff.write(diff_changing_values(f"targets/t{i}.py", text))
        for i in range(2000):
            text = CODE * 40 + guarded(f"/targets/t{i % 200}.py#l{i % 10}", "v = 1\n")
            write(repo / f"src/s{i}.py", text)
            diff.write(diff_changing_values(f"src/s{i}.py", text))
    return ["--no-scan", "p.diff"]


def lint_removals(repo: Path) -> list[str]:
    write(repo / "f.py", guarded("f.py", "v = 1\n"))
    lines = 400_000
    with open(repo / "p.diff", "w") as diff:
        diff.write(f"--- a/f.py\n+++ b/f.py\n@@ -2,{lines} +2,0 @@\n")
        for _ in range(lines // 1000):
            diff.write(f"-{CODE}" * 1000)
    return ["--no-scan", "p.diff"]


CASES = [
    Case("scan_20k_files", scan_files, "20000 files walked (200 with directives)"),
    Case("scan_256mb_j1", lambda r: scan_large(r, 1), "8 files walked (1 with"),
    Case("scan_256mb_j8", lambda r: scan_large(r, 8), "8 files walked (1 with"),
    Case("scan_registry_300", lambda r: scan_registry(r, 300), "300 labels"),
    Case(
        "scan_registry_600",
        lambda r: scan_registry(r, 600),
        "600 labels",
        half_size_case="scan_registry_300",
    ),
    Case("lint_2k_pairs", lint_pairs, "2200 files checked, 2000 pairs"),
    Case("lint_400k_removals", lint_removals, "1 file checked, 1 pair"),
    Case("lint_registry_1000", lambda r: lint_registry(r, 1000), "1000 pairs"),
    Case(
        "lint_registry_2000",
        lambda r: lint_registry(r, 2000),
        "2000 pairs",
        half_size_case="lint_registry_1000",
    ),
]


def run(binary: str, args: list[str], repo: Path) -> Sample:
    start = time.perf_counter()
    process = subprocess.Popen(
        [binary, *args],
        cwd=repo,
        stdin=subprocess.DEVNULL,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    _, status, usage = os.wait4(process.pid, 0)
    seconds = time.perf_counter() - start
    process.returncode = os.waitstatus_to_exitcode(status)
    kilobytes = usage.ru_maxrss / (1024 if sys.platform == "darwin" else 1)
    if process.returncode != 0:
        sys.exit(f"{binary} {' '.join(args)}: exit code {process.returncode}")
    return Sample(seconds, kilobytes / 1024)


def summarize(samples: list[Sample]) -> Sample:
    # How many threads reach their peak at once varies, but the highest sum is stable.
    return Sample(median(s.seconds for s in samples), max(s.megabytes for s in samples))


def measure(case: Case, base: str, head: str, repo: Path) -> Result:
    args = case.write_input(repo)
    check = subprocess.run(
        [head, *args, "-v"], cwd=repo, capture_output=True, text=True
    )
    if check.returncode != 0 or case.expected_output not in check.stderr:
        sys.exit(
            f"{case.name}: expected '{case.expected_output}', got:\n{check.stderr[-1000:]}"
        )

    binaries = {"head": head, "base": base}
    samples: dict[str, list[Sample]] = {name: [] for name in binaries}
    deadline = time.monotonic() + SECONDS_PER_CASE
    for i in range(MAX_RUNS):
        if i >= MIN_RUNS and time.monotonic() > deadline:
            break
        for name in list(binaries)[:: 1 if i % 2 else -1]:
            samples[name].append(run(binaries[name], args, repo))
    return Result(summarize(samples["base"]), summarize(samples["head"]))


def problems(name: str, result: Result) -> list[str]:
    found = []
    if result.head.seconds > result.base.seconds * MAX_TIME_RATIO:
        found.append("SLOWER")
    if result.head.megabytes > result.base.megabytes * MAX_MEMORY_RATIO:
        found.append("MORE MEMORY")
    if result.growth and result.growth > MAX_GROWTH:
        known = name.rsplit("_", 1)[0] in KNOWN_QUADRATIC
        found.append("known quadratic" if known else "QUADRATIC")
    return found


def megabytes(sample: Sample) -> str:
    if sample.megabytes < MEMORY_FLOOR:
        return f"<{MEMORY_FLOOR}"
    return f"{sample.megabytes:.0f}"


def row(name: str, result: Result) -> str:
    base, head = result.base, result.head
    cells = [
        name,
        f"{base.seconds * 1e3:.1f}",
        f"{head.seconds * 1e3:.1f}",
        f"{head.seconds / base.seconds:.2f}",
        megabytes(base),
        megabytes(head),
        f"{result.growth:.1f}x" if result.growth else "",
        ", ".join(problems(name, result)) or "ok",
    ]
    return f"| {' | '.join(cells)} |"


def main() -> int:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    base, head = (str(Path(arg).resolve(strict=True)) for arg in sys.argv[1:])

    results: dict[str, Result] = {}
    for case in CASES:
        with tempfile.TemporaryDirectory() as tmp:
            repo = Path(tmp)
            (repo / ".git").mkdir()
            result = measure(case, base, head, repo)
        if case.half_size_case:
            growth = result.head.seconds / results[case.half_size_case].head.seconds
            result = Result(result.base, result.head, growth)
        results[case.name] = result

    report = "\n".join(
        [
            "| Case | Base (ms) | Head (ms) | Ratio | Base (MB) | Head (MB) | Time for 2x input | |",
            "|---|--:|--:|--:|--:|--:|--:|---|",
            *(row(name, result) for name, result in results.items()),
        ]
    )
    print(report)
    if summary := os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(summary, "a") as file:
            file.write(report + "\n")
    return int(
        any(p.isupper() for name, r in results.items() for p in problems(name, r))
    )


if __name__ == "__main__":
    sys.exit(main())
