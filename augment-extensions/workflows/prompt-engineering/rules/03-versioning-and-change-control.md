# 03. Prompt Versioning and Change Control

Keep each prompt body, metadata record, adapter, evaluation set, and result record identifiable. Use this rule with the [prompt contract](01-prompt-contracts.md), [evaluation workflow](02-evaluation-and-regression.md), and [multi-tool drift review](04-multi-tool-rule-sets.md).

## 1. Identify the artifacts

For each maintained prompt or rule set, record:

- stable prompt ID and human-readable purpose;
- version and lifecycle status, such as draft, proposed, adopted, deprecated, or retired;
- canonical body location and content hash or immutable revision;
- intended audience, supported targets, and known limitations;
- required inputs, permissions, dependencies, and output contract;
- linked acceptance criteria and evaluation case-set revision; and
- evaluation result records and rollback reference.

Give adapters their own identity or revision. A prompt version does not prove that an adapter has the same content or behavior. A dataset revision and result record are separate artifacts from the prompt.

## 2. Classify changes by behavior and compatibility

Use the project's versioning policy when one exists. Otherwise, record the compatibility impact explicitly and use a consistent policy:

- Increment a major version when a change breaks an advertised output, supported target, permission boundary, or required input contract.
- Increment a minor version for a backward-compatible behavior or capability change that consumers may need to review.
- Increment a patch version for wording or metadata changes that are not intended to change behavior.

If a wording-only edit changes evaluation outcomes, treat it as a behavior change. Explain the intended difference, affected criteria, compatibility assumptions, and any migration needed. Do not classify by line count alone.

## 3. Record and evaluate each change

For every proposed version, record the rationale, old and new version, behavior changed, supported targets, compatibility impact, cases to rerun, result links, adoption status, and rollback reference. Keep the diff reviewable and do not overwrite the last adopted body or its evidence.

Before adoption:

1. Review the change against the current contract and security boundaries.
2. Identify affected criteria, adapters, datasets, and downstream output consumers.
3. Run the relevant retained regression cases against both baseline and candidate under recorded comparable conditions.
4. Resolve every required failure or mark adoption blocked. A waiver must name an authorized owner, rationale, expiry or review point, and affected risk.
5. Update the status and result record only after the decision is made.

## 4. Keep rollback practical

Retain the prior prompt body, metadata, adapters, and result record. A rollback reference must identify a specific prior revision, not just say “revert.” Document which adapter pointers or configuration references must return to that revision and which evaluation cases to rerun after rollback. Rollback restores a known artifact; it does not prove that a changed model, host, or dataset behaves as before.

## 5. Keep the history honest

Record failed, skipped, and inconclusive evaluations. Distinguish an adopted version from a candidate, and a locally reviewed change from a deployed or provider-tested change. Do not claim an adapter is synchronized because its source file changed; use the [drift review](04-multi-tool-rule-sets.md).
