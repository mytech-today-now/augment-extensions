# Validation and Operations

Validate cost policies as operational controls before enabling them. A successful configuration parse or dashboard render does not prove correct attribution, safe action, or acceptable service quality.

## Validate the measurement path

Use synthetic events and billing fixtures to verify dimensions, units, currency conversion, time-window boundaries, duplicate suppression, late arrivals, aggregation, and source labels. Compare transformed totals with an independent calculation and later confirmed evidence where available. Check how missing, inconsistent, revised, and unallocated values appear to operators.

Confirm that estimates expose their rate source and effective date. Verify that provider-reported values remain labeled with their source and status, and that confirmed charges are not presented before reconciliation. Test dashboards and alerts with delayed or incomplete data, not only a complete happy path.

```text
fixture -> ingestion -> normalized signal -> dashboard or alert -> policy decision
                         verify provenance, freshness, scope, and uncertainty at each step
```

Use synthetic fixtures until the consuming system's data-access and test rules authorize another source.

## Validate policy behavior

Before activation, test:

- each configured scope, trigger, observation window, and response bound;
- minimum sample, freshness, attribution, and data-failure behavior;
- expected workload changes, seasonality, release events, and alert false positives;
- eligible and ineligible request classes, task quality and safety requirements, and model candidate removal;
- repeated events, retries, duplicate transitions, concurrency, and action cancellation;
- recovery, hysteresis, cooldown, queue effects, control-plane failure, disablement, and rollback;
- notification content, audit records, exceptions, and privacy redaction.

Use replay or simulation where possible. Compare historical decisions with the approved policy, record known limitations, and have the service owner review results. Keep the simulation clearly separated from production controls.

## Roll out and review deliberately

Start in observation or alert-only mode when practical. Confirm data freshness and alert context with the workload owner. Introduce automation through the consuming service's normal change process, with a documented activation window, scope, owner, success criteria, and rollback. Review cost, quality, latency, availability, safety signals, and false positives together. Expand scope only after the owner accepts the evidence.

Set a review cadence based on billing reconciliation, workload change, incident history, and policy risk. Recheck thresholds and candidate models after changes to volume, product behavior, rates, provider reporting, prompts, model versions, or service objectives. Expire or revalidate temporary exceptions. Keep retired policies and approval history according to local retention rules.

Use a review record that captures the policy version, cost evidence class, service impact, false positives, missed changes, exceptions, and the reason for any proposed adjustment.

## Make disablement practical

Document the operator action that disables automated control, where its current state is visible, and how the prior approved route or throttle is restored. Ensure alerting continues if automation is off unless the owner has explicitly chosen otherwise. Test disablement and rollback without depending on the same signal or control path whose failure triggered the incident. Record the person, time, scope, and reason for a manual override.
