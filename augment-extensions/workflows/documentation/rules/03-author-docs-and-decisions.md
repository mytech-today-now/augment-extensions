# Author Documentation and Decisions

Update only the confirmed parts of the affected record. Match its readers, existing format, and project review process.

## 1. Write README files and module guides from verified behavior

Check that descriptions, prerequisites, supported interfaces, installation steps, examples, links, and limits still match their sources. Keep procedures specific enough to follow and avoid broad claims that the evidence does not support.

Before editing, read the target and its local diff. Preserve useful authored material, local overrides, and accurate historical context. Make a focused edit and reread the whole affected section next to the evidence.

## 2. Keep examples honest

An example must either be checked against the relevant implementation and project toolchain or clearly labeled as illustrative. State environment, version, fixture, or prerequisite assumptions that affect whether it can run. Do not describe an unexecuted command as tested.

```text
Example status: Illustrative only. Not run in the consuming project.
```

Do not put invented production values, credentials, customer data, or project policies into examples. Use synthetic values when a concrete scenario helps.

## 3. Use generators for generated content

Find the canonical input and documented generator for generated documents, indexes, or exports. Review their behavior and any local changes before regeneration. Run the owning tool only when safe, then inspect the generated diff and update the source when it needs correction.

Do not hand-edit generated output when its source or generator owns the content. If the process is undocumented or might overwrite local authorship, stop and ask the owner for the supported path.

## 4. Treat durable decisions as decisions

Create or amend a decision record only when the change makes, changes, or clarifies a durable choice, constraint, tradeoff, or rationale under the project's process. A documentation correction or implementation detail alone does not require a new decision.

- Follow the project's existing record format, owner, approval, and status terms.
- Preserve the earlier rationale and history when an accepted decision changes.
- Use the established amendment or supersession mechanism when one exists.
- Leave a decision record unchanged when no authorized decision changed.
- Ask the accountable owner when authority, approval, or historical status is unclear.

Do not introduce an ADR system or require a new template. The [ADR Support workflow](../../adr-support/README.md) is an optional companion when the project wants lifecycle guidance.
