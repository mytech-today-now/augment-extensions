# Set Criteria and Dispositions

## Use project-owned criteria

For every scenario, list the required measures, their approved thresholds, the evidence source, and the decision owner. Derive criteria from the consuming project's approved SLOs, capacity objectives, risk limits, or explicit owner decisions. Do not copy a sample threshold from another system or invent a universal target.

Select only measures relevant to the system and decision. A service might need latency percentiles, successful throughput, error rate, saturation, resource limits, queue depth, or recovery time. Another system may require different measures. Define population, measurement window, aggregation, and acceptable missing-data behavior so results can be evaluated consistently.

State absolute acceptance limits separately from any baseline-relative regression trigger. A relative improvement does not erase an absolute breach. A small change against a noisy baseline does not automatically mean there was no regression.

## Define safety guardrails before execution

Record maximum load, cost or quota limits, operational stop signals, duration boundaries, and conditions that require an immediate abort. Identify who observes each signal and who can stop the run. Set the response for partial results, lost instrumentation, generator failure, dependency degradation, and unexpected impact on other users.

For stress testing, specify expected overload behavior and the capacity-discovery objective. Define whether bounded rejection, graceful degradation, or recovery is expected. Do not count a system crash or impact to an unapproved dependency as a successful capacity result merely because demand exceeded its limit.

## Assign a disposition to each objective

- **PASS**: Required evidence is valid, all required approved criteria are met, and safety and recovery criteria for that objective are satisfied.
- **FAIL**: Valid evidence shows a required criterion was breached, an expected safety behavior failed, or required recovery did not occur.
- **INCONCLUSIVE**: The run occurred, but missing or invalid measurements, unstable conditions, unexpected changes, or uncertainty prevent a reliable decision.
- **NOT RUN**: The scenario was not executed, including when approval, safe conditions, required thresholds, or necessary instrumentation were not ready.

Use the consuming project's outcome vocabulary if it exists, while preserving these distinctions. A team may mark a stress objective as passed because it identified the planned capacity behavior and recovery. Report that result only for that objective. Evaluate normal-load acceptance separately.

Do not report a pass when required thresholds or valid instrumentation are missing. If execution occurred without preapproved acceptance criteria, report **INCONCLUSIVE** and obtain an owner decision before using the result for acceptance. If the test was stopped before valid evidence could be collected, report **NOT RUN** or **INCONCLUSIVE** based on whether any meaningful portion of the objective was completed, and explain the limit.

## Make the decision reviewable

For each disposition, cite the measured evidence, thresholds, anomalies, conditions, and decision owner. Separate observation from interpretation. State which criteria were met, breached, unavailable, or not applicable, and why. A summary such as "fast" or "stable" is not a measurable result.
