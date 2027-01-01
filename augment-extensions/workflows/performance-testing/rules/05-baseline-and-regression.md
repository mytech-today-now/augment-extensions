# Compare a Baseline and Detect Regressions

## Establish comparability

Before drawing a regression conclusion, compare the baseline and candidate scenario across the factors that materially affect the measures:

- Workload shape, request or operation mix, load level, ramp, duration, and data state.
- Metric definitions, sampling, aggregation windows, instrument versions, and measurement points.
- Environment, deployment topology, system and dependency revisions, configuration, and feature flags.
- Generator placement, shared infrastructure, quotas, autoscaling state, and run timing.

Record relevant differences. If a difference could change the result and cannot be explained or controlled, mark the comparison **INCONCLUSIVE**. Do not claim no regression from unlike runs.

## Evaluate absolute and relative evidence

Report whether each approved absolute threshold passed or failed. Separately show the change from the chosen baseline using the same metric definition and identify any owner-approved comparison trigger. Keep units, aggregation, direction, and relevant windows clear. A favorable relative change cannot override an absolute failure, and a baseline-relative change is not a new acceptance target unless an owner approved it.

For stress tests, compare boundary and recovery behavior only with a baseline that uses materially comparable steps, observations, and recovery conditions. A newly identified boundary is a capacity finding; it does not prove the normal-load scenario passed.

## Account for repeatability and uncertainty

Plan repeats when variability could change the decision. Use a project-approved method to summarize repeated runs and show the spread or range that matters. Keep individual results available when aggregation would hide a breach or instability. Do not select only a favorable run or infer certainty from a single measurement.

Consider measurement noise, warmup, background traffic, noisy neighbors, short-lived spikes, sampling loss, limited samples, time-window changes, and known instrumentation error. If uncertainty could change the outcome and the project has no approved decision method, report the result as inconclusive and ask the owner to define one before making an acceptance claim.

## State the strength of the conclusion

Describe what the evidence supports and under which conditions. Distinguish a confirmed threshold breach from a baseline difference, a likely signal from a noisy observation, and a capacity discovery from a normal-load acceptance result. Name environment drift, uncontrolled changes, and missing signals as limitations. Do not state "no regression" when the runs are not comparable or the evidence is too uncertain.
