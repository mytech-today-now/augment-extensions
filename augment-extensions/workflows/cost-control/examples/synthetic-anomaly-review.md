# Synthetic Cost Anomaly Review

This fictional example demonstrates evidence handling. It contains no real provider, price, threshold, billing record, or production policy.

## Alert summary

- **Scope:** synthetic project, background summarization workload, one review window.
- **Signal:** internal estimated cost derived from observed usage and the team's locally configured rate reference.
- **Freshness:** recent enough for the alert-only policy stage; the provider's reported usage has arrived but reconciliation is pending.
- **Baseline:** comparable scheduled workload windows selected by the owner. A new batch schedule is a possible explanation.
- **Coverage:** input and output usage are present for most events. A small unattributed portion remains and is displayed as unknown.
- **Confirmed cost:** invoice data for this period is not yet available.

## Investigation

The alert is above its operator-configured review condition. The on-call operator checks the release and batch schedule, verifies the estimate's rate reference and effective date, and asks the workload owner whether the new schedule was expected. The usage mix changed with the new schedule, so the current period is not directly comparable to the old baseline. The missing attribution is not treated as zero.

The operator records the event as a suspected workload shift, keeps the policy in alert-only mode, and waits for the owner to confirm the schedule and for the provider report to reconcile. No model downgrade is made because cost evidence is not yet confirmed and the task's candidate-model quality review has not been completed.

## Follow-up decision

After the workload owner confirms the schedule, the team updates the baseline through its review process and corrects the missing attribution. When confirmed cost becomes available, finance compares it with the earlier estimate and records the variance. If the budget concern remains, the owner may propose a scoped throttle for this background workload, test it in simulation, and approve the response, recovery condition, user notice, and rollback path.

## Evidence record

| Evidence | State | Use |
| --- | --- | --- |
| Internal estimate | Available, provisional | Timely anomaly signal only |
| Provider-reported usage | Available, reconciliation pending | Usage comparison and attribution review |
| Confirmed invoice cost | Not yet available | No conclusion about final charged total |
| Workload context | Owner confirmation pending | Do not treat the baseline change as an unexplained anomaly |
| Candidate model evaluation | Not completed | No automatic model downgrade |
