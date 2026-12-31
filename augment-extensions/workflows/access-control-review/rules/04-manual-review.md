# Manual Review

Use a repeatable review to connect authorization intent, policy, implementation, tests, and evidence.

## Review the evidence

1. Read the consuming project's instructions, authorization requirements, policy ownership, security review process, and relevant implementation guidance.
2. Confirm the review scope: protected data and operations, actors, tenants, services, trust boundaries, and changed policy or code paths.
3. Compare the design and expected decision cases with enforcement locations, queries, APIs, background paths, and administrative operations.
4. Examine automated test cases and results for representative grants, denials, failure handling, object and tenant boundaries, and alternate paths.
5. Review configuration, exceptions, delegated access, permission changes, revocation, cache behavior, and logging as relevant.
6. Identify missing evidence and distinguish an observed defect from an unresolved question or unverified behavior.

Check for uncovered entry points, overbroad grants, bypasses, sensitive data exposure, inconsistent enforcement, unsafe failure handling, stale permissions, undocumented exceptions, and avoidable policy complexity. Do not report a concern as a confirmed finding without supporting evidence.

## Record the review

Use the consuming project's existing review record when available. Where these fields fit its process, capture:

- Scope and the change or policy reviewed.
- Evidence examined, including relevant tests, configuration, and review artifacts.
- Findings and the evidence supporting each finding.
- Unresolved risks, unavailable checks, and assumptions.
- Outcome using the project's established terms and approval policy.
- Follow-up owner or action and any applicable local due date.

Keep the record proportionate to the change. Do not create a new approval chain, severity scheme, or risk score where the project has not defined one. A review outcome describes the reviewed evidence and decision; it is not a guarantee that the system has no authorization flaws.

See the [synthetic authorization review record](../examples/authorization-review-record.md) for an illustrative format.
