# Caching, Revocation, and Operations

Authorization data changes. A cached permit can outlive a role, relationship, owner, tenant, attribute, or policy change. Define and enforce a freshness bound.

## Scope cache keys and lifetime

If a decision is cached, its key must distinguish every input that can change the result:

- Authenticated subject or workload identity.
- Exact resource or safe resource scope, and action.
- Tenant.
- Relevant context and attributes, or a stable version of that context.
- Policy version and relevant relationship or membership version.

Keep lifetime within the revocation limit. Omitting action, tenant, resource, or policy version can reuse a permit in another context. Do not cache beyond tested semantics.

## Invalidate and recheck

Invalidate on role or membership removal, relationship deletion, ownership transfer, policy update, attribute expiry, account disablement, and tenant move. If events can be delayed or missed, add version checks, bounded expiry, or authoritative re-evaluation.

For high-impact changes, authorize close to mutation and use concurrency control so the checked resource state is the state changed. An earlier decision cannot authorize a different later state without review.

Test stale grants and denials. A stale denial harms availability; a stale permit may violate confidentiality or integrity.

## Plan for outages and recovery

Document policy, relationship, attribute, invalidation, and cache outages. Deny protected operations without a valid decision. Define health signals, timeouts, safe errors, recovery, and consistency checks.

## Monitor without leaking data

Measure outcomes, unresolved inputs, policy version, latency, stale data, cache behavior, and denials with minimized fields. Restrict log access. Exclude credentials, tokens, full request bodies, and unnecessary attributes. Use opaque correlation values only with appropriate protection and retention.
