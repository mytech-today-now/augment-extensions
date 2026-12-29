# Budgets and Anomaly Detection

Budgets express an owner's constraint. Anomaly detection identifies a change that needs explanation. Neither should rely on a universal number copied from an unrelated workload.

## Scope budgets to how work is owned

Define budgets at a useful level such as service, project, environment, team, workload, or provider account. A single aggregate ceiling can hide a rapidly growing workload or misattribute shared costs. State whether the budget concerns estimated operational cost, provider-reported cost, or confirmed charges, and identify its currency and period.

Use separate warning, review, and response stages only when they match the team's authority and recovery process. The owner must choose values from approved budgets, workload history, business impact, source delay, and risk tolerance. Document who can change them and how they are reviewed. Budgets do not authorize every possible intervention.

## Build a comparable baseline

For each monitored signal, record the workload cohort and the baseline method. Compare equivalent time windows and scopes. Depending on the workload, an appropriate baseline might consider prior comparable periods, rolling windows, expected request volume, active users, batch schedules, release cycles, or workload-specific demand indicators.

Check for:

- seasonality, scheduled peaks, campaigns, and recurring jobs;
- changes in request volume, input or output size, task mix, retry rate, caching, or concurrency;
- provider, model, routing, prompt, tool, or product changes;
- new projects, experiments, evaluations, backfills, or traffic shifts;
- changes to prices, discounts, currency conversion, allocation, or reporting coverage.

Choose a statistical or rule-based method that the owner can explain and validate. Set minimum sample, attribution, and freshness requirements. A complex detector does not compensate for sparse data or an invalid comparison. Keep the baseline version and training period visible, and refresh it after material workload or pricing changes.

```text
alert only when:
  monitored scope matches the policy
  signal freshness and coverage meet the configured bar
  baseline cohort and comparison window are valid
  operator-defined anomaly condition persists as configured
otherwise:
  report uncertainty and request review
```

The conditions and values are owned by the consuming system. This sketch does not define a threshold or detection algorithm.

## Tune triggers from local evidence

Configure anomaly thresholds, persistence, and alert sensitivity using the workload's observed distribution, budget, false-positive cost, response delay, and tolerance for missed events. Avoid claiming a threshold is universal. Use a review period to compare candidate thresholds against historical incidents and known expected changes. Record expected alert volume and who can approve tuning.

An alert should explain at least:

- the affected scope and window, current value, baseline, and comparison method;
- evidence class, currency, source, source update time, and data freshness;
- attribution coverage, sample sufficiency, and known missing or provisional data;
- relevant workload, deployment, model, rate, and schedule changes;
- the policy stage reached, if any, and the permitted next action;
- owner, runbook or investigation path, and confidence or uncertainty.

Use a deduplication or grouping rule that preserves materially different scopes and changes. Suppression must be bounded and visible. Do not permanently silence an alert because it was inconvenient once.

## Investigate before disruptive response

An anomaly is a signal to investigate, not proof of misuse or a command to downgrade. Confirm the data source, freshness, comparison cohort, and attribution. Check expected releases and jobs, traffic or token changes, retries, routing changes, and delayed billing. Ask the workload owner when the alert does not explain its cause or service impact.

Use alert-only handling or the policy's explicitly configured response while context is incomplete. Automatic action is appropriate only when a separately authorized policy has enough reliable context and its response remains within the approved service and safety constraints.

## Review quality

Track false positives, missed incidents, time to detect, attribution gaps, response impact, and differences between early estimates and reconciled costs. Tune one material detector or budget at a time where practical, record the reason and expected effect, and keep a rollback path for the prior baseline or threshold.
