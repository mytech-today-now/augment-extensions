# Performance Testing Workflow Index

Use this workflow to plan a performance question, define an approved scenario, observe a bounded run, and record what the evidence supports. The consuming project owns its service objectives, capacity limits, tools, risk decisions, approvals, and release criteria.

## Choose the question

- **Load testing** exercises a representative project-defined workload at expected and agreed peak demand. It asks whether normal-load criteria are met under the recorded conditions.
- **Stress testing** moves beyond expected demand in controlled steps to identify capacity limits, failure behavior, and recovery. A useful capacity finding does not establish normal-load acceptance.
- **Soak testing** sustains an agreed workload long enough to look for degradation such as resource growth, leaks, queue accumulation, or instability.

Use [Plan the question and authorization](01-plan-and-authorize.md) before selecting or approving a run.

## Define and operate a scenario

1. Use [Define the scenario and instrumentation](02-scenario-and-instrumentation.md) to record the workload, environment, data, measures, controls, and comparison conditions.
2. Use [Set criteria and dispositions](03-criteria-and-outcomes.md) to link each acceptance measure to an approved project decision.
3. Use [Run, observe, and recover](04-run-and-recover.md) to bound execution and prepare stop and recovery actions.
4. Use [Compare a baseline and detect regressions](05-baseline-and-regression.md) when the evidence is materially comparable.
5. Use [Record, review, and maintain evidence](06-record-and-maintain.md) to retain the decision and its limits.

## Use honest dispositions

- **PASS** means valid evidence met every required criterion for the stated objective.
- **FAIL** means valid evidence breached one or more required criteria or an expected safety behavior.
- **INCONCLUSIVE** means evidence or comparison conditions do not support a reliable decision.
- **NOT RUN** means execution did not occur. It is not a pass and has no measured result.

Do not report a pass when thresholds, valid instrumentation, required approvals, or interpretable run conditions are missing. Use the outcome that matches the evidence and explain the reason.

## Limits

This module is static guidance. It does not run or make a performance test safe. It does not provide universal thresholds, grant authorization, approve production traffic, or prove that a consuming system meets its objectives.
