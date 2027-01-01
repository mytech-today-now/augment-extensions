# Run, Observe, and Recover

## Confirm the run is ready

Before generating load, recheck the exact target, environment, revision, data, approval, workload ceiling, run window, dependencies, observers, instrumentation, abort controls, and recovery steps. Confirm that the person operating the test knows how to stop every generator and how to reach the system owner. Stop before execution if a required condition is missing or has changed.

Use the consuming project's approved tools and run procedures. This module does not recommend a particular generator or provide executable test scripts.

## Repeatable run sequence

1. Confirm the approved target, revision, configuration, test data, observer, and load bounds.
2. Start only the planned workload and follow its approved ramp, hold, and stop schedule.
3. Observe the system, dependencies, generator, health signals, and stop conditions throughout the run.
4. Stop load generation when an abort condition is met or an owner directs it.
5. Follow the recovery plan, check system health, and record the result and any residual effects.

## Observe the system, not only the generator

During the run, observe the system under test, its dependencies, relevant resource and queue signals, user-impact indicators, the generator, and the agreed stop conditions. Keep an operator available for the full approved period. Record material changes, interruptions, scaling events, retries, and anomalies with their time and effect on the evidence.

For load tests, follow the approved ramp and expected-demand profile. For stress tests, increase demand only through the preapproved steps, observe each boundary, and stop at the agreed limit. For soak tests, check the sustained workload and trend signals over the approved interval. Do not extend or intensify a run without the required approval.

## Stop when required

Stop load generation if an abort threshold is reached, the target is uncertain, monitoring becomes unavailable, load exceeds its bound, an unapproved dependency is affected, a system owner asks to stop, or conditions otherwise become unsafe. Use the approved cancellation procedure instead of relying on a dashboard timeout or closing one terminal window.

Record the stop time, reason, person who stopped the run, generated load at the time, observed effects, and whether the partial run supports any part of the original question. Assign an honest disposition; an interrupted run is not automatically a pass or fail.

## Recover and clean up

After completion or cancellation, stop every generator and scheduled task, disable temporary load sources, and follow the approved recovery plan. Check system health, dependencies, queues, resource use, alerts, autoscaling, and any external quota or cost signals that could remain affected. Reset or remove synthetic test data only through the approved procedure. Confirm that temporary resources and access are cleaned up.

Record when recovery checks completed and any residual effects or follow-up owner. Do not declare recovery complete while a relevant health signal is unavailable or an unexplained side effect remains.
