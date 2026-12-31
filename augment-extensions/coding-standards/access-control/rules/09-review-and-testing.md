# Authorization Review and Testing

Treat the authorization design as an explicit matrix of subjects, actions, resources, tenants, and required context. A successful login or a test of one controller does not establish coverage for all objects or alternate execution paths.

## Build the decision matrix

For each protected resource and action, record:

| Question | What to record |
|---|---|
| Subject | User or workload identity, role, tenant membership, and source |
| Action | Exact operation and whether it changes state or reveals data |
| Resource | Specific object, owner, tenant, classification, and lifecycle state |
| Context | Required attributes or relationships, source, integrity, and freshness |
| Enforcement | Server-side point that blocks the operation before data or side effects |
| Default | Result for no match, malformed inputs, unknown action, or unavailable policy |
| Revocation | Maximum delay and cache or replica behavior after access is removed |

Do not infer effective permission from role names alone. Document inheritance, exceptions, administrative privileges, and which policy rule takes precedence.

## Test both sides of each rule

Include:

- Intended allow, same user with the wrong action, and another user with a peer object's identifier.
- Wrong tenant, no membership, expired role, self-grant attempt, and role-hierarchy boundary.
- Missing, forged, conflicting, stale, and malformed attributes.
- Direct, inherited, deleted, cyclic, and stale relationships.
- Unknown policy result, timeout, invalid schema, batch result mismatch, and unavailable data source.
- List, search, count, export, nested, bulk, create, update, delete, and object-property paths.
- Background job replay, expired delegation, impersonation, ownership transfer, and service identity scope.
- Role or relationship revocation while decisions are cached or requests are in flight.
- Safe handling of inaccessible versus nonexistent objects where existence matters.

Use synthetic identities and resources. Keep policy unit tests, adapter tests, and end-to-end enforcement tests distinct. Confirm that a denied test does not accidentally pass because the resource is missing or the request failed authentication for an unrelated reason.

## Review before release

1. Confirm every operation and alternate entry point has a server-side enforcement point.
2. Trace decision inputs to authoritative sources and record freshness limits.
3. Verify client-controlled fields cannot alter owner, tenant, role, permission, or policy state.
4. Review collection filtering, counts, exports, and nested resources.
5. Review policy changes, tests, approvals, rollout, rollback, and log fields.
6. Verify revocation in a test environment and state what remains unverified for other environments.
7. Review effective permissions periodically and remove temporary or unused grants.

Use the [authorization code-review checklist](../examples/authorization-code-review-checklist.md) and [policy test matrix](../examples/policy-test-matrix.md) as starting points, then apply the consuming project's own security requirements.
