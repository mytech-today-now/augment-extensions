# Measurement and Maintenance

## Review the whole operating path

At a locally chosen review point or after a material change, assess:

- which in-scope systems and risks have a detection, and which do not;
- source coverage, event quality, delay, loss, and dependency health;
- alert volume, duplicates, useful context, false positives, and false negatives when measurable;
- triage ownership, routing, acknowledgement, escalation, and response timeliness under local definitions;
- reviewer and operator effort, queue load, and unresolved handoffs;
- detection and playbook owners, approvals, versions, and policy references.

Define the population, denominator, time period, and missing data for any reported measure. Explain what the measure cannot show. A low alert count, a high test pass rate, or a short response time alone does not establish security or complete coverage.

## Revalidate when inputs change

Review affected use cases when systems, identity flows, event schemas, data handling, access, integrations, threat assumptions, source owners, alert routing, incident processes, or project policies change. Check whether the original purpose and authorization still apply before retaining a source or expanding its use.

Revalidate a detection when a material dependency changes, coverage is uncertain, signal quality degrades, a meaningful event is missed, or tuning may suppress relevant activity. Rehearse playbooks under an approved safe method when authority, controls, dependencies, or recovery steps change.

## Update, retire, and report

For each change, record the reason, owner, affected scope, review evidence, coverage impact, approval under local process, and next review trigger. Retire a detection when its objective, source, system, or owner no longer applies; document the gap and any replacement or handoff. Do not silently disable a rule to improve an alert metric.

Keep results proportionate to evidence. Separate active coverage, tested coverage, known gaps, unresolved questions, and retired logic. Report operational limits and residual uncertainty to the owner responsible for the monitoring decision.

```text
Measure and scope: <definition, denominator, and period>
Signal and operating result: <quality, load, and missing data>
Change trigger: <system, source, threat, policy, or owner change>
Decision: <revalidate, update, retire, or record a gap>
Owner and next review: <local responsibility and trigger>
```
