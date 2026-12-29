# Update Project Knowledge

After evidence and authority are reconciled, make the smallest accurate change to each affected record. Keep the result consistent with current code, approved intent, and the project's established writing and review process.

## 1. Update only confirmed impacts

Use the change-to-knowledge map to select targets. Correct stale terminology, interfaces, examples, assumptions, links, constraints, and procedures only when evidence supports the update. Keep unrelated cleanup separate. Preserve content that remains accurate and explain why an expected document was not changed.

Before editing each target:

1. Confirm the source and the target's owner or generator.
2. Read the target and its local diff to identify authored content.
3. Apply the smallest supported change and retain unrelated material.
4. Re-read the result against implementation and approved intent.

Write for the readers of the existing record. Keep terminology consistent with code and adjacent documentation. Use the project's own format, headings, ownership metadata, and review gates rather than introducing a new template as policy.

## 2. Use the owning generator

For a generated file, identify its authoritative input and owning command or pipeline. Review the generator's behavior and the target diff before running it. Regenerate only when safe, then inspect the resulting output. Do not hand-edit generated output when a source or generator owns it.

If the generator is unknown, the output has local edits, or regeneration could overwrite user work, stop and request an owner or maintainer to identify the safe update path. Do not guess a command or use a broad refresh that changes unrelated outputs.

```text
Verified source update -> documented generator -> generated output review -> link and content validation
```

This sequence names responsibilities, not a particular tool.

## 3. Keep copies and exports in scope

After updating canonical knowledge, determine whether maintained summaries, indexes, local mirrors, or published exports also need an update. Update them through their owner or generator. Do not treat a copy as canonical merely because it is easier to edit.

Record the source and output revisions or hashes only when the project already uses those identifiers or they materially improve traceability. Do not introduce redundant snapshots of live task state or secrets.

## 4. Review the actual diff

Compare the final diff with the impact map. Confirm that each material change is represented, that unrelated content was preserved, and that the edit does not overstate approval or completion. If the diff includes unexpected generated churn, local edits, or unrelated records, stop and restore only through a safe, reviewed method. Do not discard other contributors' changes to make the output look clean.
