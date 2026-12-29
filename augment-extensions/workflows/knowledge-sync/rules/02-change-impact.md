# Assess Change Impact

Use implementation evidence to identify which project knowledge may have become stale. The goal is to make each possible update reviewable, not to edit every document that mentions the changed area.

## 1. Establish the change boundary

Inspect the relevant diff and revision range. Read the task or change record, tests, configuration, schemas, interfaces, and owner notes that explain why the change was made. Confirm which files are generated and which edits predate the current task. A file's presence in a diff proves that it changed; it does not prove that every related knowledge source needs an update.

Group changes by externally meaningful capability, interface, constraint, operational action, or decision. Ignore formatting-only or internal changes when evidence shows that project knowledge remains accurate. Record the reason for either updating or leaving a related record unchanged.

## 2. Map changes to review candidates

For every material change, list the evidence and the records that could be affected. Mark an item as update, review with owner, no change, or unresolved. Include the reason and evidence for a no-change result when readers might otherwise expect an update.

For each impact row:

1. Name one observable change and the revision where it appears.
2. Cite the evidence that confirms its behavior or intent.
3. Identify the knowledge record that could be affected.
4. Choose an action and explain why it follows from the evidence.

```markdown
| Change | Evidence | Knowledge candidate | Action | Owner or blocker |
|---|---|---|---|---|
| Request limit changed | Implementation and boundary test | API reference | Regenerate and compare | API owner reviews |
| Internal helper renamed | No public or operational impact found | User guide | No change, rationale recorded | None identified |
```

This is an illustrative format. Use the project's own change record if it already captures the same information.

## 3. Check downstream consumers

Trace interfaces and procedures to their consumers. Consider public APIs, examples, client configuration, deployment instructions, monitoring thresholds, support procedures, decision assumptions, and linked shared guidance only when the code or process change can affect them. Use tests and configuration to verify the boundaries. Ask an owner when a downstream contract is not represented in repository evidence.

Do not infer that a requirement changed only because an implementation changed. The implementation may instead have drifted from an approved requirement. Preserve that distinction for the reconciliation step.

## 4. Stop at missing evidence

When a material impact cannot be assessed from accessible sources, mark it unknown and name the evidence or owner needed. Do not broaden the scope by guessing. A short, partial impact map with an explicit gap is more accurate than an unsupported claim that all documentation is current.
