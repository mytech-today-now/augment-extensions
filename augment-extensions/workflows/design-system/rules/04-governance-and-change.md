# Governance and Change

## Define decision roles using local authority

The adopting project assigns names or roles for design-system ownership, review, approval, implementation, release, and exceptions. Responsibilities may be combined, but the person or group authorized to approve a decision must be clear. Do not assume that a designer, implementer, repository maintainer, or agent can approve a decision without project evidence.

Keep the authoritative decision and implementation evidence in the project's normal systems. This module does not create a new governance platform or replace policy.

## Use a reviewable contribution path

Adapt the following lifecycle to the local process:

1. **Propose:** explain the need, users, scope, affected foundations, and alternatives.
2. **Triage:** identify the owner, applicable rules, known consumers, and review path.
3. **Review:** check token or component reuse, accessibility, content, compatibility, maintainability, and migration needs that apply.
4. **Approve:** record the authorized decision and any conditions or exceptions before implementation is represented as approved.
5. **Implement and document:** update the authoritative source, consumers, examples, and release notes required by the project.
6. **Adopt and verify:** perform the project's checks and communicate the change to affected contributors.
7. **Reassess:** revisit the decision when product needs, supported platforms, ownership, policies, or consumer evidence change.

If a project combines or omits stages, document its equivalent. Do not report implementation complete as design-system approval unless the project's approval process says so.

## Review for impact and compatibility

Review the purpose and meaning of a change, not only its syntax or appearance. Identify affected tokens, components, patterns, product surfaces, consuming teams, and migration cost. Check whether existing documented usage remains valid and whether the change is additive, compatible, deprecated, or breaking under local policy.

For a proposed exception, record the authority, reason, precise scope, affected consumers, residual concern, expiry or review trigger if applicable, and any temporary safeguards. Keep a request separate from its approval. An undocumented, expired, or unowned exception is not approved.

## Version, release, and migration

Follow the consuming project's versioning and distribution model. Explain compatibility expectations before a shared contract is released or adopted. Provide an actionable migration path for a breaking or deprecated decision, including replacement guidance, affected consumers, validation, and the owner responsible for completion.

Use a deprecation period or compatibility bridge only when local policy and implementation support it. State the criteria and authority for removal. Do not promise a compatibility window that the project has not approved.

## Preserve unresolved decisions

When ownership, approval, release timing, compatibility, or an exception cannot be confirmed, keep the affected item unresolved and identify who can decide it. Continue independent, reversible documentation work if useful, but do not quietly turn an open question into a standard.
