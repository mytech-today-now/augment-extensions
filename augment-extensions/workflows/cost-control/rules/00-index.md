# AI Workload Cost Control Rules Index

Use this workflow to measure cost with known provenance, identify changes that deserve investigation, and apply only the responses authorized for the affected workload.

## Lifecycle

1. **Define the workload and owner.** Identify the project, environment, workload, service owner, finance contact, and quality or safety obligations in scope.
2. **Choose and label evidence.** Separate internal estimates, provider-reported usage, and confirmed invoice data. Record source, currency, reporting period, update time, and known gaps.
3. **Set a comparable baseline.** Compare like workloads over meaningful windows. Account for seasonality, deployments, traffic mix, and model or prompt changes.
4. **Investigate an alert.** Confirm scope, source freshness, attribution, and plausible workload changes before a disruptive action. Mark uncertainty explicitly.
5. **Apply an authorized response.** Use a versioned, scoped policy with bounded actions, protected service requirements, recovery rules, and an explicit stale-data behavior.
6. **Review and reconcile.** Compare timely signals with later billing evidence, assess false positives and service impact, then tune the policy through normal change control.

```text
measure -> compare -> investigate -> authorize -> bound -> observe -> recover
```

Each transition needs observable evidence. An alert can start investigation, but only the policy's approved conditions can authorize a control action.

## Rule map

- [01 Measurement and data quality](01-measurement-and-data-quality.md) defines dimensions, evidence labels, time and currency handling, attribution, and reconciliation.
- [02 Budgets and anomaly detection](02-budgets-and-anomaly-detection.md) covers scoped budgets, baselines, alert context, and false-positive handling.
- [03 Policy design and authorization](03-policy-design-and-authorization.md) defines the minimum content and authority for an automatic policy.
- [04 Throttling and model routing](04-throttling-and-model-routing.md) explains bounded controls and model suitability checks.
- [05 Stale data, hysteresis, and recovery](05-stale-data-hysteresis-and-recovery.md) addresses unreliable signals, stable transitions, and rollback.
- [06 Security, privacy, and audit](06-security-privacy-and-audit.md) covers data minimization, access control, traceability, and incidents.
- [07 Validation and operations](07-validation-and-operations.md) covers policy tests, staged rollout, ongoing review, and disablement.

## Mandatory boundaries

- Do not invent prices, provider features, model rankings, cost limits, or production policy. Configure them from authoritative current evidence and workload-owner decisions.
- Do not treat a token counter or estimate as a confirmed charge. Do not treat a confirmed charge as timely request-level telemetry unless the source supports that use.
- Do not take a disruptive action from an unexplained alert. Require enough source, freshness, scope, and workload context to distinguish an anomaly from an expected change.
- Do not downgrade a request when the candidate model or operating mode has not been evaluated for the task's quality, safety, data handling, latency, and availability requirements.
- Do not enable automation without explicit authorization, a record of the policy version, a reversible action, a recovery path, and a way to disable the control.
- Decide and document what happens when data is stale, missing, or unreliable. No single fail-open or fail-closed choice fits every workload.
