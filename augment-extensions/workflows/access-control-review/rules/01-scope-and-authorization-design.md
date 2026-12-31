# Scope and Authorization Design

Define what the system protects and what a valid authorization decision means before reviewing implementation details.

## Separate identity from permission

Authentication establishes or verifies identity. Authorization decides whether a subject may perform a requested action on a particular resource under stated conditions. An authenticated identity is not automatically authorized for every resource or operation. Some resources may be intentionally public or available without authentication; document those cases as explicit policy decisions.

## Establish the scope

Map the authorization surface that is relevant to the change or service:

- **Subjects:** human users, groups, service identities, jobs, and other callers.
- **Resources and data:** records, collections, files, actions, tenant-owned data, and sensitive operations.
- **Operations:** read, create, update, delete, export, administer, delegate, and other domain actions.
- **Entry points:** user interfaces, APIs, message handlers, scheduled work, callbacks, exports, internal services, and alternate routes where applicable.
- **Boundaries:** tenants, ownership, data classifications, network or service boundaries, trust zones, and transitions between them.
- **Policy inputs:** subject and resource attributes, relationships, request context, their authoritative sources, owners, integrity, and freshness.

Identify intended public access, protected actions, policy owners, and the system boundary for the review. Follow the consuming project's threat-modeling and data-classification processes where they apply.

## State expected decisions

Create a compact decision table or equivalent record. For each important operation, identify the subject or subject condition, action, resource scope, relevant context, expected allow or deny outcome, and the policy or requirement that supports it. Include representative denials as well as grants. This makes gaps and ambiguous policy inputs visible before implementation review.

## Choose a model from the requirements

Select and document a model that matches the relationships and policy changes the system must express. Role-based access control (RBAC), attribute-based access control (ABAC), relationship-based access control (ReBAC), access control lists (ACLs), and hybrids each have trade-offs. Do not treat any one model as universally correct. Consider policy comprehensibility, ownership, change frequency, relationship depth, scale, and how decisions can be reviewed and tested.

## Record policy constraints

Address the following where relevant to the system:

- Least privilege and explicit default behavior for protected operations.
- Separation of privileged duties, administrative actions, and delegated authority.
- Service identities and the narrow resources and actions each identity needs.
- Tenant and ownership boundaries, including list, bulk, export, and nested-resource behavior.
- Permission grants, changes, revocation, exceptions, and temporary access.
- Policy and attribute ownership, integrity, freshness, and review responsibility.

Use the consuming project's own approval, exception, and review process. Record unresolved policy decisions instead of filling them in with assumed roles or universal thresholds.
