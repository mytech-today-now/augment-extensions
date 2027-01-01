# Record, Review, and Maintain Evidence

## Keep a decision record

Use the consuming project's established record location and vocabulary. For each scenario, capture enough context to interpret and, when useful, reproduce the run:

- Decision question, behavior or journey, test type, system boundary, owner, approver, and run operator.
- Environment, revision, configuration, dependencies, data source, and run time window.
- Workload shape, request mix, load level, concurrency or arrival model, ramp, duration, warmup, and cooldown as applicable.
- Metric definitions, instrumentation sources, validity checks, sample or time windows, and missing signals.
- Approved absolute criteria, baseline-relative criteria, load bounds, abort limits, stop actions, and recovery expectations.
- Baseline and candidate identifiers and any material differences in workload or conditions.
- Results, repeats, uncertainty, anomalies, operational effects, recovery checks, limitations, and follow-up owner.
- Final disposition for each objective and the reviewer or decision authority.

Link to approved dashboards or raw result locations when access is appropriate. Do not paste credentials, personal data, customer records, or sensitive operational detail into a report. Respect the consuming project's retention and access policies.

## Review before relying on the result

Have the system owner or designated reviewer confirm that the run answered the stated question, criteria were approved before evaluation, instrumentation was valid, safety bounds were respected, and the disposition follows the evidence. For a stress test, confirm that a capacity result is not presented as normal-load acceptance. For an inconclusive result, name the missing evidence or condition and the next step needed to resolve it.

## Maintain scenarios and baselines

Revisit a scenario when the service, workload, dependencies, topology, instrumentation, objectives, or safety assumptions change. Keep the revision and conditions attached to each result. A stale result may provide historical context, but it is not current proof under changed conditions.

Define how a baseline is selected, refreshed, and retained through the consuming project's process. Do not silently replace a baseline after seeing a candidate result. Record why a replacement is comparable and who approved it.
