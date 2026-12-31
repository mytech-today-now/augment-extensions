# Authorization Code-Review Checklist

Apply this checklist to the consuming project's actual handlers, services, queries, workers, policy rules, and deployment configuration.

## Decision inputs

- [ ] Is identity separated from permission, and is the decision bound to subject, action, resource, tenant, and context?
- [ ] Are ownership, membership, roles, attributes, and relationships authoritative and current?
- [ ] Are client IDs and privilege fields untrusted? Do invalid or unavailable required inputs deny?

## Enforcement coverage

- [ ] Does server-side enforcement precede data release and side effects on every route, service, file, and job?
- [ ] Are UI and gateway checks supplemental, with explicit permissions for each action?

## Objects and tenants

- [ ] Are reads, writes, exports, lists, searches, counts, batches, and nested resources scoped?
- [ ] Are tenant and authorization query predicates combined, values bound, and query structure allowlisted?
- [ ] Is object existence hidden when needed, and can mass assignment alter protected fields?

## Privilege and policy lifecycle

- [ ] Can users self-grant through another path, role hierarchy, invitation, or identity alias?
- [ ] Are separation of duties, bounded delegation, ownership transfer, impersonation, and emergency access tested?
- [ ] Do jobs and service identities preserve requester scope and least privilege?
- [ ] Are policy changes reviewed, versioned, tested, observable, and recoverable?

## Freshness and evidence

- [ ] Do cache keys and lifetime satisfy identity, resource, action, tenant, context, policy, and revocation needs?
- [ ] Are concurrent changes, stale grants and denials, provider failures, batch mismatches, and collection paths tested?
- [ ] Are logs useful without secrets or unnecessary attributes, and is evidence bounded to what was verified?
