# Define the Scenario and Instrumentation

## Describe a reproducible workload

Define the action or journey under test and explain why the workload represents the question. Record the request or operation mix, arrival pattern, concurrency or other relevant load measure, ramp, steady period, duration, pauses, retries, and any warmup or cooldown. For stress testing, describe the controlled step size and hold or observation periods. For soak testing, define the sustained profile and when trend measurements will be taken.

Do not assume that a single concurrency value, request rate, data size, or user journey represents the system. Explain assumptions and how they relate to the consuming project's expected and approved demand. Use synthetic or approved test data that is safe to repeat and reset.

## Record run conditions

Record enough context to interpret or reproduce a result, as applicable:

- Environment, region or topology, system revision, configuration, feature flags, and relevant dependency versions.
- Test-tool and generator versions, load-generator placement and limits, and any shared resource conditions.
- Data source and reset approach, with sensitive values omitted from the record.
- Workload shape, run window, time basis, warmup, duration, and operator.
- Approval reference, bounds, stop conditions, and expected recovery behavior.
- Baseline or comparison run and any differences that may affect comparability.

Capture material configuration changes during a run rather than silently treating the whole run as one condition.

## Select valid measures

Choose measures that answer the test question and can be measured reliably. Depending on the system, consider:

- Latency percentiles and their measurement point, population, aggregation window, and sample count.
- Successful throughput and the unit of work counted, with rejected or retried work represented clearly.
- Error and timeout rates, including which failures are included in the denominator.
- Saturation and resource limits for relevant compute, storage, network, or connection pools.
- Queue depth, backlog age, and completion or drain rate for asynchronous work.
- Health, degradation, and recovery behavior when load is reduced or stopped.
- Resource and stability trends for soak tests.

Define the measure precisely enough that baseline and candidate records mean the same thing. If a metric is sampled, filtered, aggregated, estimated, or partially missing, record that limitation.

## Check the measurement system

Before the run, verify that instrumentation is present, the expected signals arrive, clocks and windows are interpretable, and the generator can produce and observe the planned load. Consider whether sampling, dropped events, client-side limits, network placement, or shared telemetry could hide or distort results. Record how measurement validity will be checked and what loss of a required signal means for the disposition.

## Define comparison conditions

Identify a baseline that answers the same question. Aim to hold workload, metric definitions, environment, configuration, and data conditions materially consistent. State what differences are acceptable and what would make a direct comparison inconclusive. Agree these conditions before looking at candidate results to avoid selecting a favorable comparison afterward.
