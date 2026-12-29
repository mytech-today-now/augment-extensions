# Maintain Decision History

Use the consuming project's decision-record format for changes that alter a durable choice, constraint, tradeoff, or rationale. A documentation correction or implementation detail does not automatically require a new decision record.

## 1. Preserve decision context

When creating or amending a decision record, preserve the context that explains the original choice. Where the project's format supports them, keep the decision identifier, date, owner, status, rationale, alternatives, consequences, related implementation, and references to evidence. Do not backdate a new choice or imply that it was always in effect.

Check the existing record's status and history before editing. Follow local conventions for appendices, revisions, superseding records, or immutable history. Do not impose an ADR scheme on a project that has no decision log.

## 2. Amend or supersede without rewriting history

If a later authorized decision changes an earlier choice, record the new context and connect it to the older record. Keep the older decision available with its original rationale and status transition. Update current navigation or indexes using the project's established process.

Use an amendment or supersession note when the project format permits:

```markdown
## Later review
- Date: [date chosen by the project]
- Status: superseded, amended, or under review
- New decision: [link to the record approved by the project]
- Reason: [evidence-backed explanation]
- Prior rationale retained: [link or section reference]
```

This is a template fragment, not a ready decision. Do not fill in approval or ownership from inference.

## 3. Separate behavior from authorization

Tests and code can establish what the current implementation does. They do not by themselves prove that a changed product, security, operational, or business constraint was approved. When current behavior contradicts a recorded decision, mark the contradiction and ask the owner whether the record, implementation, or both need authorized change.

Do not downgrade or supersede a historical record simply to make current documentation match code. Record the issue and keep the conflict open until the project resolves it.

## 4. Record traceable status

Use the project's own status vocabulary and ownership fields. Distinguish proposed, approved, implemented, superseded, and unknown states only where the project defines them. A task closure or a generated catalog entry does not authorize a decision change.
