# Reconcile Facts Before Editing

Reconcile every proposed factual update against the current implementation and the sources that govern it. Decide what a record should say only after its evidence and authority are clear.

## 1. Assign an evidence state

Use consistent states in the impact map or project record:

- **Verified**: directly supported by current implementation, tests, configuration, or an authoritative record.
- **Assumed**: plausible but not yet confirmed by an adequate source.
- **Stale**: contradicted by newer authoritative evidence or by verified current behavior.
- **Conflicting**: two sources with plausible authority disagree, or an owner decision is needed to select precedence.
- **Unknown**: evidence or access is insufficient to determine the fact.

Name the evidence and revision behind a verified state. Do not use a confidence word as a substitute for a source. An assumption remains an assumption until verified.

```markdown
| Fact | Evidence | State | Safe next action |
|---|---|---|---|
| The current limit is 200 | Implementation and boundary test at revision `abc123` | Verified | Update the reference if its source is confirmed |
| The old decision rationale still applies | No current owner statement found | Unknown | Ask the decision owner |
```

Values above are synthetic examples, not repository facts.

## 2. Resolve precedence from policy

Use source precedence that the consuming project has actually documented. A current test can verify behavior but may not approve a product requirement. A decision record can explain an approved constraint but may not reflect a later authorized change. Determine whether each source is authoritative for behavior, intent, operation, or publication.

If precedence is absent, inconsistent, or disputed, preserve each source and ask the accountable owner to resolve it. Do not silently select the newest file, merge incompatible statements, or rewrite a conflict into apparent agreement.

## 3. Preserve local and user-authored content

Before editing, inspect the exact target and its local diff. Keep manual notes, local overrides, and content from other contributors. If generated content includes manual changes, stop and use the documented recovery or approval path rather than regenerating over them. Make narrowly scoped edits after the source and authority are established.

If authorization is missing, a target is protected, or a local edit cannot be safely distinguished from generated output, leave it untouched and record the blocker. Ask for owner resolution when needed to proceed.

## 4. Do not erase uncertainty

Keep unresolved states visible in the resulting record. Do not call the workflow complete because a file was updated. Mark the fact, affected record, evidence gap, and decision needed so another reviewer can continue without repeating unsafe assumptions.
