# Relationship-Based Access Control

Relationship-Based Access Control (ReBAC) derives access from explicit relationships between subjects and resources, sometimes through groups, folders, projects, or organizations. A relationship is meaningful only when its type, direction, scope, and lifecycle are defined.

## Give relationships precise meaning

For each relation, specify who may create it, which subject and resource types it connects, which actions it grants, whether it is inherited, and how it is removed. Prefer explicit relation names such as `editor_of` or `member_of` over ambiguous labels such as `related`.

- Keep relationships tenant-scoped unless cross-tenant sharing is an explicit, reviewed feature.
- Define whether parent-child relations inherit access and whether a child can narrow or override inherited access.
- Bound graph traversal by depth, result count, or another documented limit. Ensure cycles cannot cause unbounded work or accidental broad access.
- Resolve relationships from a trusted source. Do not accept client assertions as authority to create or expand a relation.

## Protect relation changes

Creating, changing, transferring, or deleting a relationship is itself a privileged operation. Authorize the actor, target subject, resource, tenant, and exact relation before the mutation. Apply approved invitation and sharing workflows, prevent self-grant through relation creation, and audit high-impact grants without logging unnecessary personal data.

## Specify consistency and revocation

Choose a maximum delay for relationship changes to affect decisions. Describe whether checks use a fresh lookup, replicated data, a consistency token, or another guarantee of the selected system. A successful write or healthy service does not prove every evaluator sees the new relationship.

For removals, test the time until direct, inherited, cached, and asynchronous paths stop granting access. Deny or refresh when the policy's required freshness cannot be met. For a high-impact mutation, recheck the relationship at execution if it may have changed after the initial decision.

## Example

This is a relationship model sketch, not an engine-specific tuple format:

```text
subject: reviewer-17
relation: reviewer_of
resource: project-42
tenant: tenant-cyan

project-42 contains document-88.
reviewer_of grants read and comment on documents in the project.
It does not grant approve, share, change ownership, or access another tenant.

Permit read on document-88 while the active reviewer relation exists.
Deny approve because the relation grants no approval action.
Deny after the relation is removed, including after the documented freshness bound.
```

## Test relationship paths

Test direct and inherited access, the wrong relation direction, another tenant, missing targets, cycles, traversal limits, relation changes, deleted parents, concurrent updates, and stale replicas or caches. Compare a relationship query with representative individual decisions when using a query or list API.
