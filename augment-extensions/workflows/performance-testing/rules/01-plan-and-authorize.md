# Plan the Question and Authorization

## Start from a decision

State what decision the test will inform before choosing a tool or workload. Identify the behavior or user journey, the system boundary, the expected impact of a bad result, the system owner, the test operator, the approver, and who will review the evidence. Follow the consuming project's change, release, and test policies.

Choose a test type that matches the question:

- Use **load testing** to evaluate a representative workload at expected and explicitly agreed peak demand.
- Use **stress testing** to increase demand beyond expected levels in controlled steps. State what failure or degradation is expected beyond capacity and whether recovery is part of the acceptance criteria.
- Use **soak testing** to sustain a defined workload for a project-approved interval that can reveal time-related degradation.

Keep their objectives separate. Discovering a capacity boundary during a stress test does not show that normal-load SLOs pass. A soak scenario may be required even when a short load test passes.

## Bound the scope

Before execution, record the system and version under test, target environment, workload boundary, relevant dependencies, test data, planned run window, expected duration, load ceiling, and who may be affected. Decide whether the test includes warmup, ramp, steady state, cooldown, retries, background jobs, autoscaling, or recovery observation. State what is excluded.

Prefer an approved isolated non-production environment. A label such as benchmark, staging, or automated does not prove that the environment is isolated or harmless. Confirm that the endpoint, data, credentials, and downstream services are appropriate for the test.

## Require explicit authorization where impact is possible

Do not begin a test that could affect production, shared infrastructure, third-party services, external quotas, or other users until the responsible owner has explicitly approved the exact scope. The approval record must identify the owner and operator, environment and time window, workload and maximum bounds, coordination contacts, monitoring owner, stop conditions, and recovery plan. Reconfirm approval when any material condition changes.

Account for cost, rate limits, service quotas, autoscaling behavior, queue growth, downstream dependencies, and external-provider impact when they apply. Consider whether a load generator or data source could become the bottleneck or create an unintended external effect.

## Protect data and credentials

Use synthetic or otherwise explicitly approved test data. Do not put credentials, tokens, personal data, customer records, or sensitive operational details in scripts, command history, screenshots, or reports. Use the consuming project's approved secret and data-handling mechanisms, and retain only the evidence needed for the decision.

## Readiness decision

Proceed only when the objective, owner, approval, environment, data, measurements, thresholds, bounds, stop conditions, and recovery plan are ready for the chosen scenario. If a required authorization or safety condition is absent, record **NOT RUN** and the missing prerequisite. Do not substitute an operator's assumption for approval.
