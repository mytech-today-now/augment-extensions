# Validate and Close the Loop

Validate the resulting knowledge against the source evidence, then report exactly what changed and what remains unresolved. Completion means the reviewed scope is accounted for, not that every project source is universally synchronized.

## 1. Review the changed records together

Re-read each edited record next to the implementation, approved decision, or process it describes. Check links, examples, interface names, commands, ownership, dates, versions, generated outputs, and references to linked modules where they apply. Verify that the update came from its owning source or generator.

Compare the final changes with the impact map. Confirm that changed records do not contradict one another, that historical context remains visible, and that unrelated local edits are intact. Do not claim that validation passed based only on the presence of new text.

Use this review sequence:

1. Re-read each changed record beside its source evidence.
2. Check links, versions, dates, generated outputs, and examples that changed.
3. Compare completed, deferred, conflicting, and unknown items with the impact map.
4. Confirm the report describes only checks that actually ran.

## 2. Run relevant project checks

Use the smallest documented checks that verify the changed claims. Examples include the repository's documentation link check, schema or generated-file check, focused test, command help, module validation, and package or export check. Do not invent a check when the project provides none. Report skipped or unavailable checks with the reason.

Distinguish checks that establish file structure from checks that establish meaning. A parser can validate syntax, and a link checker can validate destinations, but neither proves that a decision was authorized or that documentation is complete.

## 3. Record completed and unresolved work

Use the project's existing task, pull request, change, or handoff format. If the project has no format, use the optional [synchronization record template](../templates/synchronization-record.md). Record the reviewed revision, sources, changes made, checks and results, owners consulted, and known limits. Keep sensitive content out of the record.

Set each impact item to a truthful state such as updated and verified, reviewed with no change, deferred, blocked, conflicting, or unknown. Name the next owner or evidence required for a real follow-up. Do not invent follow-up work to make a report appear complete.

## 4. Stop when safe completion is not possible

Leave a blocker when source precedence is disputed, approval is missing, local edits cannot be preserved safely, a generator's behavior is unknown, or required evidence is unavailable. Keep affected records intact. Ask the accountable owner a specific question and explain which updates depend on the answer.

```markdown
Status: Partial
Verified updates: [records and checks]
Deferred or blocked: [record, reason, and required owner or evidence]
Unverified: [claim or external behavior not checked]
```

The example is a reporting shape, not a completion claim.
