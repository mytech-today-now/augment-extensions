# Continuous Review and Audit

Continuous posture management depends on current scope, relevant policies, reliable sources, accountable owners, and understandable history. Scheduling an assessment does not make its coverage complete or authorize broader access.

## Set an approved reassessment model

Choose periodic or change-triggered review according to the consuming project's risk, change rate, source capabilities, and operational limits. Record the owner, schedule or trigger, policy version, scope version, source freshness expectation, and failure route. Define local thresholds rather than adopting universal intervals.

Reassess when:

- An account, project, subscription, environment, resource owner, or business purpose changes.
- A relevant configuration, permission, exposure, policy, benchmark, or exception changes.
- An identity, integration, inventory source, or collection method changes.
- A control fails, evidence becomes stale, a finding recurs, or new risk information applies.
- Coverage, source availability, cost, or operational impact falls outside approved limits.

If the authorized source is unavailable or a scheduled review is skipped, record the affected scope and route the gap. Do not reuse stale results as current evidence.

## Monitor for drift and recurrence

Compare new observations with the previous verified state and the applicable policy version. Distinguish a resource change, policy change, inventory correction, source change, parser change, and evidence gap. Record the change time, owner, affected findings, and whether revalidation is needed.

Alerting or ticket automation should be bounded by approved rules for deduplication, ownership, sensitivity, rate, retries, and failure handling. Keep notifications and ticket creation separate from resource mutation. Do not assume a provider integration or automatic remediation feature exists.

## Maintain an auditable decision history

Retain enough information to reconstruct why an assessment ran, what it covered, what it found, who decided, what changed, and how closure was verified. Follow approved retention and deletion schedules. Protect evidence from unauthorized access and alteration. Keep sensitive raw configuration separate from broadly visible summaries and remove credentials before storage or export.

Each report or dashboard should identify its time range, inventory scope, excluded assets, policy version, source coverage, stale or missing observations, duplicate handling, and confidence limits. Keep accepted exceptions and not-assessed resources distinct from compliant observations.

## Use measures with explicit definitions

Useful measures may include inventory coverage, findings by risk and age, permission or exposure recurrence, owner assignment, exception age, verification completion, policy coverage, and drift. Define the population, numerator, denominator, time range, exclusions, source freshness, and local threshold for every measure. A lower finding count may result from reduced coverage or changed policy; it does not by itself show improved security.

Review whether policies still match approved objectives, owners and routing still work, evidence remains proportionate, remediation is verified, and recurring causes need design changes. Record decisions to revise, retire, or keep each policy and when reassessment is due.
