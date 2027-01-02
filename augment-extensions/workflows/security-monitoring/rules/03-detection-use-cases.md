# Detection Use Cases

## Describe the risk and decision

Give each use case a stable identifier and concise purpose. State the threat, misuse, control failure, or operational risk it addresses, the affected boundary, and what decision a signal should support. Link to the relevant threat model, architecture record, or project requirement when one exists. Use the project's chosen taxonomy if it helps; do not make an external framework mandatory without project direction.

## Document the conditions

For each detection, record:

- the authorized data sources and required fields;
- the behavior, condition, correlation, or query at a level the owning team can review;
- the expected context needed to assess a match;
- exclusions, assumptions, time behavior, and dependencies;
- known blind spots, unsupported cases, and source-health risks;
- the owner and the project record for changes;
- safe evidence that can validate expected matches and important non-matches.

State whether a condition is tested, proposed, active, or retired using local terminology. Keep a link to the approved version or change record. Do not copy secrets or raw sensitive events into the detection record.

## Set honest coverage boundaries

Explain which systems, users, event types, time windows, and outcomes the condition can and cannot represent. Note required identity resolution, enrichment, parsing, or clock assumptions. A narrow use case with stated limits is more reviewable than a broad claim of complete coverage.

Do not treat a missing or incomplete signal as proof that the behavior did not occur. When a source, dependency, or assumption fails, make the affected coverage visible and route the issue to its owner.

```text
Use case: <stable local identifier and risk>
Signals and conditions: <reviewable description>
Context and dependencies: <required evidence>
Blind spots: <known unsupported cases>
Owner and validation: <accountable owner and safe evidence>
```

## Connect detection to response

Describe the alert context needed for triage, the local queue or handoff, and the playbook reference if one exists. Keep detection logic separate from authorization to isolate a system, suspend an identity, contact a person, or make another consequential change.
