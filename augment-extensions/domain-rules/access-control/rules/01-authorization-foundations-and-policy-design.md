# Authorization Foundations and Policy Design

## Distinguish the responsibilities

- **Identity** is the representation of a person, service, workload, or other actor in a particular system.
- **Authentication** establishes which identity is making a request and with what assurance. A verified identity is not automatically allowed to access every resource.
- **Authorization** decides whether that subject may perform a named action on a specific resource under the current policy and context. Public resources can be authorized without authentication when policy explicitly allows it.
- **Enforcement** applies the decision at a trusted boundary. A hidden button, disabled menu item, frontend route guard, or untrusted client claim does not enforce authorization.

Validate authentication before deriving a subject, evaluate policy before a protected side effect, and enforce at a trusted boundary.

## Define the decision tuple

For each protected operation, identify:

| Input | Questions to settle |
|---|---|
| Subject | Which user, service, workload, or delegated actor is requesting access? What trusted identity proves it? |
| Action | Is the operation read, list, create, update, delete, export, administer, invite, or another explicit action? |
| Resource | Which exact object, collection, tenant, field, or operation is being protected? |
| Tenant | Which tenant owns the resource and which tenant is the subject acting within? Is either value derived from authoritative state? |
| Context | Which trusted, relevant conditions apply, such as time, resource state, authentication strength, or verified workload identity? |

Do not let a client choose a role, owner, tenant, classification, or policy result and treat that value as authoritative. Resolve security-relevant values from a trusted source or validate their provenance, integrity, and freshness. Decide how missing, malformed, conflicting, stale, or unavailable inputs behave. They must not grant more access.

Use narrow, stable rules. State whether access is direct or inherited, which actions it covers, and how ownership changes, sessions, jobs, and caches respond to revocation.

## Choose a model that fits the relationship

- **Role-based access control (RBAC)** maps managed roles to permissions and suits stable job functions. Define assignment authority, scope, hierarchy, and separation of duties. Watch for role explosion and grants that span tenants or objects.
- **Attribute-based access control (ABAC)** evaluates subject, resource, action, and environment attributes. Define an authoritative source, type, freshness, and missing-value behavior for each attribute; more conditions make policy harder to review and test.
- **Relationship-based access control (ReBAC)** derives permissions from links such as owner, editor, group member, or parent resource. Define relationship writes, inheritance, evaluation bounds, consistency, and revocation.

Choose the simplest model that expresses the policy. Combine models only with an explicit boundary and evaluation order. Keep an explanation of each allow and deny result.

## Apply safe policy principles

1. Grant the smallest set of actions and resources needed for the task, for the shortest useful duration.
2. Deny by default. Add a narrow allow rule for each legitimate use case. An unknown action, resource kind, tenant, or policy version must not inherit a broad allow.
3. Require an authorized workflow for changing roles, ownership, delegation, group membership, or administrative capability. A requester must not grant themselves authority or delegate more than they hold.
4. Separate duties when one identity should not be able to request, approve, and execute a sensitive change alone. Record the accountable approver and the scope of approval.
5. Treat administrators and support staff as subjects with explicit, bounded permissions. Define when elevation is allowed, whether it is time-limited, how it is reviewed, and what an administrator is prohibited from doing.
6. Re-evaluate access when ownership, tenant membership, relationship, role, or relevant attribute changes. A historical grant is not proof of current authority.

## Protect object and tenant boundaries

Authorize the exact object and action, not only a route or feature. Viewing one record does not authorize lists, search, aggregation, bulk, nested-resource, export, update, or delete operations. Scope each operation to the caller's permitted set and derive tenant membership from trusted state.

When object existence is sensitive, use a consistent not-found response for inaccessible and nonexistent objects. This does not replace authorization.

Define who may transfer ownership or delegate access, which permissions move, and how in-flight work and caches are revoked. Make the transition atomic with the protected state change where possible.

## Review questions

- Can the decision be described with one subject, action, resource, tenant, and set of trusted context values?
- Are role assignment, relationship creation, and policy edits themselves authorized?
- Do list and bulk paths enforce the same scope as single-object paths?
- Can a client-supplied field or guessed identifier change ownership, role, or tenant context?
- What revokes access after a user, relationship, device, or policy change?
- Which allow and deny cases will prove the intended policy?
