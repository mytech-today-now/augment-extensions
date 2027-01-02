# Alert Triage and Escalation

## Preserve useful context

Present the detection identifier and version, event time and timezone, source health, affected scope, relevant correlation references, expected behavior, known limits, and why the condition matched. Make clear which details are measured, inferred, missing, or unverified. Include only the information needed for the authorized reviewer.

## Apply local routing and priority

Follow the consuming project's terms for priority, assignment, deduplication, escalation, acknowledgement, and queue ownership. If those terms are undefined, record the local decision and accountable owner rather than introducing a universal scale or deadline. Deduplicate related alerts without discarding their separate source events or evidence references.

Assign the next assessment to an owner with the needed context and authority. Record the handoff, outstanding questions, expected next step, and any condition that requires escalation under local policy. Do not silently drop alerts when a queue or source is unavailable.

For each alert:

1. Record verified facts, inferences, missing context, and source health.
2. Confirm the affected scope and correlate duplicates without deleting provenance.
3. Apply local routing and priority, then assign an authorized reviewer.
4. Record the next handoff and escalate under local incident criteria or active-impact conditions.

## Distinguish signals from incidents

An alert reports that a condition matched. Triage must evaluate the affected scope, alternate explanations, source reliability, corroborating context, and remaining unknowns. Use the consuming project's incident definition and escalation path. Record a suspected, confirmed, benign, duplicate, or unresolved disposition only when local terminology supports it.

If evidence suggests an active impact or a disclosure, follow the project's incident-response process promptly. Do not delay a required handoff to finish a detection worksheet. Do not label a signal confirmed solely because the rule fired or because an external indicator resembles it.

## Preserve the minimum necessary evidence

Keep original records or approved references under the project's access, integrity, retention, and legal-hold rules. Record the source, collection time, timezone, method, handler, and any transformation needed to interpret the evidence. Avoid copying secrets or unnecessary personal data into tickets or chat.

For a signal that is not confirmed, retain the facts and reasoning needed for reassessment without overstating the outcome. Record what would change the decision and who owns that follow-up.

```text
Signal: <detection and version>
Evidence: <approved references and source health>
Known, inferred, and unknown: <separate each>
Disposition and route: <local terms and owner>
Incident handoff: <decision and applicable process>
```
