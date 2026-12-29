# Incident Intake and Action Record Template

This is a note-taking worksheet, not an executable configuration, universal schema, severity scale, or replacement for the consuming organization’s incident system. Use only fields permitted by local policy and link to protected records instead of copying sensitive data.

## Intake

```text
record reference: approved local incident reference
coordinator: role or approved contact
noticed at: timestamp and timezone, or approximate
event time: timestamp and timezone, or unknown
agent or workflow: approved local reference and relevant version
run or task reference: protected link or approved identifier, if available
observation: concise description and expected behavior
confidence: confirmed | suspected | unknown
activity status: continuing | paused | stopped | unknown
possible effects: people, systems, data, tools, outputs, downstream actions
initial containment: action, actor, time, and result, or none yet
local severity process: definition or owner consulted, not an invented score
open questions: unknowns and next owner
```

## Evidence references

```text
evidence item: protected link or approved reference
source and relevant version: record, prompt, configuration, or tool source
event and collection times: with timezone where known
classification: confirmed fact | plausible explanation | unknown
transformation: excerpt, hash, or redaction and who made it
access and retention: approved store and applicable local rule
```

## Action and decision timeline

| Time and timezone | Actor or owner | Type | Scope and reason | Result or current uncertainty | Evidence or approval reference |
| --- | --- | --- | --- | --- | --- |
| Replace with local record | Replace with role | Observation, request, decision, action, verification, or update | State the affected scope and reason | State confirmed, partial, failed, or unknown | Protected reference or local approval |

## Recovery verification

```text
changed state: what the evidence shows
proposed recovery: narrow target and expected result
possible side effects: downstream, unrelated work, or evidence impact
authorized approver: local role and recorded approval
operator: authorized person applying the change
verification source and result: authoritative check and observed outcome
reactivation conditions: safeguards, staged scope, stop condition, approval
remaining unrecovered or uncertain effects: state explicitly
```

## Post-incident review

```text
summary and timeline:
impact and affected scope:
detection and what helped or delayed it:
contributing conditions across workflow, controls, integration, and operations:
containment and recovery decisions:
evidence limitations and unresolved questions:
remaining risk or work:
follow-up actions with owner and local priority or due date when supported:
verification method for each follow-up:
```

Remove unused fields rather than filling them with guesses. Apply the consuming organization’s access, retention, escalation, and review requirements.
