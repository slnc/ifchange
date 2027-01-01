const MAX_TIME_RATIO: f64 = 1.25;
const MAX_MEMORY_RATIO: f64 = 1.10;
const MAX_GROWTH: f64 = 2.5;
const KNOWN_QUADRATIC: [&str; 2] = ["scan_registry_600", "lint_registry_2000"];

#[derive(Clone, Copy, Debug, PartialEq)]
pub struct Sample {
    pub seconds: f64,
    pub megabytes: f64,
}

pub struct Comparison {
    pub base: Sample,
    pub head: Sample,
    pub growth: Option<f64>,
}

/// How many threads reach their peak at once varies, but the highest sum is stable.
pub fn summarize(samples: &[Sample]) -> Sample {
    let mut seconds: Vec<f64> = samples.iter().map(|s| s.seconds).collect();
    seconds.sort_by(f64::total_cmp);
    Sample {
        seconds: seconds[seconds.len() / 2],
        megabytes: samples.iter().map(|s| s.megabytes).fold(0.0, f64::max),
    }
}

/// The ones in capitals fail the check.
pub fn problems(name: &str, comparison: &Comparison) -> Vec<&'static str> {
    let Comparison { base, head, growth } = comparison;
    let mut found = Vec::new();
    if head.seconds > base.seconds * MAX_TIME_RATIO {
        found.push("SLOWER");
    }
    if head.megabytes > base.megabytes * MAX_MEMORY_RATIO {
        found.push("MORE MEMORY");
    }
    if growth.is_some_and(|growth| growth > MAX_GROWTH) {
        found.push(if KNOWN_QUADRATIC.contains(&name) {
            "known quadratic"
        } else {
            "QUADRATIC"
        });
    }
    found
}
