#!/usr/bin/env python3
import unittest

from compare_binaries import Result, Sample, problems, summarize

BASE = Sample(seconds=1.0, megabytes=100)


class ProblemsTest(unittest.TestCase):
    def test_limits(self):
        for name, result, want in [
            ("same", Result(BASE, BASE), []),
            ("noise", Result(BASE, Sample(1.2, 105)), []),
            ("slower", Result(BASE, Sample(1.3, 100)), ["SLOWER"]),
            ("bigger", Result(BASE, Sample(1.0, 115)), ["MORE MEMORY"]),
            ("linear_2", Result(BASE, BASE, growth=2.1), []),
            ("squared_2", Result(BASE, BASE, growth=3.9), ["QUADRATIC"]),
            ("scan_registry_2", Result(BASE, BASE, growth=3.9), ["known quadratic"]),
        ]:
            with self.subTest(name):
                self.assertEqual(problems(name, result), want)

    def test_summary_is_median_time_and_highest_memory(self):
        samples = [Sample(1.0, 229), Sample(9.0, 260), Sample(2.0, 229)]
        self.assertEqual(summarize(samples), Sample(2.0, 260))


if __name__ == "__main__":
    unittest.main()
