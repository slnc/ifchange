#[path = "../benches/compare/limits.rs"]
mod limits;

use limits::{problems, summarize, Comparison, Sample};
use rstest::rstest;

const fn sample(seconds: f64, megabytes: f64) -> Sample {
    Sample { seconds, megabytes }
}

const BASE: Sample = sample(1.0, 100.0);

#[rstest]
#[case::same("any", BASE, None, &[])]
#[case::noise("any", sample(1.2, 105.0), None, &[])]
#[case::slower("any", sample(1.3, 100.0), None, &["SLOWER"])]
#[case::bigger("any", sample(1.0, 115.0), None, &["MORE MEMORY"])]
#[case::linear("any", BASE, Some(2.1), &[])]
#[case::squared("any", BASE, Some(3.9), &["QUADRATIC"])]
#[case::known("lint_registry_2000", BASE, Some(3.9), &["known quadratic"])]
fn finds_problems(
    #[case] name: &str,
    #[case] head: Sample,
    #[case] growth: Option<f64>,
    #[case] want: &[&str],
) {
    let base = BASE;
    assert_eq!(problems(name, &Comparison { base, head, growth }), want);
}

#[test]
fn summary_is_median_time_and_highest_memory() {
    let samples = [sample(1.0, 229.0), sample(9.0, 260.0), sample(2.0, 229.0)];
    assert_eq!(summarize(&samples), sample(2.0, 260.0));
}
