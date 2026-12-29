# Policy Design and Authorization

Automated cost control is a production behavior. Treat each rule as a reviewed policy with a clear scope, authority, trigger, bounded response, recovery condition, and audit record.

## Define a complete policy

Each policy should state:

1. **Owner and purpose:** accountable service and policy owners, reason for the control, and the budget or risk it addresses.
2. **Scope:** included projects, environments, workloads, request classes, providers, models, and explicit exclusions.
3. **Signal contract:** evidence class, source, dimensions, currency, time window, freshness bound, attribution requirement, and minimum usable sample.
4. **Trigger:** operator-configured conditions for entry, observation duration or persistence, and any investigation or authorization gate.
5. **Response:** ordered actions, maximum impact, concurrency or rate bounds, affected work, and a user-visible outcome when work is delayed or refused.
6. **Protected requirements:** task eligibility, quality and safety evaluation, latency and availability constraints, data residency or handling constraints, and workloads that must not change automatically.
7. **Data-failure choice:** what this policy does when its signal is stale, absent, contradictory, or below its quality bar.
8. **Recovery:** a separately defined clear condition, hold period or cooldown, normal-mode restoration, and behavior if the condition returns.
9. **Authority and exceptions:** approving role, deployment scope, exception owner and expiry, escalation route, and emergency disable authority.
10. **Audit and communication:** policy identifier and version, signal and source metadata, decision, action, operator or automation identity, notification route, and rollback reference.

```text
if scope, signal quality, authorization, and protected requirements all pass:
  apply the policy's bounded action
else:
  preserve the configured safe mode, alert, or request human review
```

The owner must choose the fallback behavior for each policy. This flow is not executable configuration.

The [policy record template](../examples/policy-record-template.md) is a documentation worksheet only. It is not a standard schema or executable provider configuration.

## Require explicit authorization

Keep monitoring, alerting, simulation, and automated action as distinct modes. A budget dashboard or alert does not grant permission to change routing, queueing, or service behavior. Require approval from the service owner and any finance, reliability, privacy, or safety authority required by local governance. Link the policy to the consuming system's normal review and change process.

Authorization must cover the exact scope, actions, limits, activation window, failure behavior, and recovery path. Reconfirm it after a material change to workload, model set, source semantics, pricing assumptions, or control implementation. Preserve human review for policy exceptions and any action that could violate a user commitment or safety requirement.

## Bound, version, and explain every action

Make actions narrow and incremental. Include a maximum affected share or workload set where appropriate, a maximum duration, cancellation behavior, and a clear notification. Treat retries as potentially billable work. Make repeated application idempotent, or detect that a prior state change is still active before acting again.

Store policy versions and their approval record. An operator must be able to identify the active version, see why it triggered, inspect the current control state, and restore the previous state. Do not edit a live policy in place without recording who changed it and when.

## Handle exceptions deliberately

Define which tasks, users, or workloads are exempt and why. Keep exceptions narrow, authorized, auditable, and time-bounded. Exceptions should identify an owner and expiry or revalidation point. If an exception prevents a cost action, keep the budget signal visible and escalate through the documented route rather than silently bypassing it.

## Keep policy separate from model judgment

Do not ask a language model to invent cost thresholds, select an unapproved substitute model, or decide that a safety or quality constraint can be waived. Trusted application policy evaluates configured signals and allowed actions. A model may help summarize an alert for an operator, but its explanation is not the source of authorization or billing truth.
