# Design Debt Workflow Index

## Choose an entry point

| Work | Rule |
|---|---|
| Start a first, bounded audit | [Define scope and find debt](01-define-scope-and-find-debt.md) |
| Capture a single inconsistency | [Record findings](02-record-findings.md) |
| Compare risk, evidence, effort, or scope | [Classify and assess](03-classify-and-assess.md) |
| Choose the next work and record a decision | [Prioritize and decide](04-prioritize-and-decide.md) |
| Turn an authorized decision into implementation | [Plan and deliver remediation](05-plan-and-deliver-remediation.md) |
| Review a change, close a record, or learn from recurrence | [Verify, close, and prevent](06-verify-close-and-prevent.md) |

For a first audit, read rules 01 through 06 in order. For an individual finding, capture the evidence and unknowns in rule 02 before assessing it. Do not create implementation work for a proposed disposition that has not passed the consuming project's required decision route.

For each finding:

1. Verify the applicable expectation and the review scope.
2. Record evidence, impact, confidence, and unknowns separately.
3. Follow local ownership and approval rules for a disposition.
4. Link implementation and current verification evidence before closure.

## Evidence and authority

Use the consuming project's current product goals, requirements, design references, content guidance, component and token sources, accessibility policy, implementation, release information, and approval records. Identify which source applies to the reviewed journey and revision. If sources conflict, record the conflict and follow the project's precedence process.

Keep directly observed facts separate from interpretation, possible impact, and suggested direction. Label evidence limits and confidence. A screenshot, code path, issue, count, score, or completed ticket supports only what it actually shows. A sample does not establish complete product coverage. Linking this workflow does not establish that an audit happened or that a finding is true.

## Distinguish design debt from other work

Design debt concerns a mismatch in intended product experience, shared design guidance, patterns, content, interaction, accessibility, platform behavior, or ownership that has an evidenced cost. It can require design, product, accessibility, content, and implementation decisions together. Do not assign every decision to a single discipline merely because one team opened the record.

Implementation complexity without an experience mismatch may be technical debt. A difference with a current product rationale may be intentional variation. A potential accessibility barrier may need immediate handling through local accessibility and incident policy even while design-debt disposition remains undecided. Link related work and preserve each owner's decision boundary.

## Agent boundaries

Inspect repository sources before advising. State when evidence, impact, authority, or ownership is unclear. Use `Unknown from available evidence` or equivalent. Do not invent data, approval, severity, priority, user impact, or due dates. Ask for an owner decision only when it is required to proceed safely. Keep proposed changes within the request and avoid a broad redesign or mass rewrite.

## Record and follow through

Use the [reusable record template](../examples/design-debt-record-template.md) or the consuming project's existing tracker. Adapt field names and statuses to local conventions. Keep the record linked to its evidence, decision, implementation work, verification, and remaining uncertainty. A finding is not verified closed just because a ticket moved to done.
