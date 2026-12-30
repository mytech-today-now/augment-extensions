# Draft and Review With the Owner

## Build a structured input record

Before drafting, record the fields that apply. Use the consuming project's own record or template when one exists.

```text
Candidate range and exact revision: <verified source boundary>
Authoritative version source and policy: <path and documented rules>
Audience, tone, and contribution policy: <project guidance>
Existing release-note or changelog format: <path or example>
Verified changes and claim evidence: <claim-to-source references>
Required checks and actual outcomes: <PASS, FAIL, NOT RUN, or UNVERIFIED>
Canonical changelog and generated outputs: <confirmed paths or none found>
Relevant export artifacts: <current configuration, source, and provenance>
Open conflicts or decisions: <owner input required, or none>
```

Do not guess fields that are unavailable. Mark them unknown and use [the evidence rule](01-evidence-and-scope.md) or [the artifact rule](04-changelog-and-export-artifacts.md) to resolve them.

## Follow the project's format

Read recent accepted notes and the documented contributor policy. Match their structure, headings, audience, terminology, detail, and link conventions. Do not introduce a new changelog format or a new generator because this workflow has a template.

Write concise entries around the verified user impact. Include compatibility changes, deprecations, migration actions, and known limitations when the project's format calls for them and the evidence supports them. Do not pad notes with implementation details or list routine checks as product features. Exclude private task IDs, statuses, internal discussions, and sensitive details from public-facing text.

If the project has no established format, request owner direction before adding a canonical structure. A draft can be prepared separately for review, but it does not establish a new project convention.

## Review before accepting or writing

The authorized human reviewer checks:

- Factual accuracy and evidence for each material statement.
- Completeness of user-visible changes within the verified range.
- Compatibility impact, deprecations, migrations, and known limitations.
- Link correctness, attribution, audience, terminology, and tone.
- Secrets, personal information, internal-only content, and disclosure restrictions.
- Required checks, failures, skipped work, and candidate revision identity.
- Version proposal rationale and any unresolved uncertainty.

Keep separate review checkpoints before:

1. Accepting a version proposal.
2. Modifying the canonical changelog or release-note source.
3. Generating or replacing an artifact.
4. Creating a tag, publishing, or deploying.

At every checkpoint, follow the project's named approval policy. A generated draft, local validation, green check, or previous approval does not authorize the next action. If required evidence or authority is absent, mark `NEEDS OWNER INPUT` or `BLOCKED` and state the exact decision or evidence needed.

Use [the rule index](00-index.md) for outcome labels. Use the [successful example](../examples/successful-release-review.md) and [blocked example](../examples/blocked-release-draft.md) as illustrations only.
