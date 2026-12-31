# coding-standards/access-control Specification

## Purpose

Defines reusable, project-agnostic developer guidance for designing, implementing, testing, and reviewing authorization controls across application and service boundaries.

## Requirements

### Requirement: The module provides static cross-language authorization guidance

The module SHALL explain authorization patterns without requiring a framework, identity provider, database, authorization engine, policy language, or runtime. It SHALL make clear that linking the module does not enforce access controls.

#### Scenario: A team selects guidance for its project
- **WHEN** a developer reads or links the module
- **THEN** the guidance directs the developer to the consuming project's supported technologies and policies
- **AND** Augx does not add authorization enforcement or call an authorization provider

### Requirement: Authorization decisions use trusted request context and fail closed

The module SHALL distinguish authentication from authorization and define each decision in terms of subject, resource, action, and relevant context. It SHALL require least privilege, deny-by-default, trusted server-side enforcement, and safe denial when required policy inputs or decision services are missing, invalid, stale, ambiguous, or unavailable.

#### Scenario: A protected operation receives incomplete or untrusted inputs
- **GIVEN** a request does not provide all trusted inputs required by the policy
- **WHEN** the protected operation reaches an enforcement boundary
- **THEN** the operation is denied until the inputs are validated or supplied by an authoritative source
- **AND** hiding a user-interface control is not treated as authorization

### Requirement: RBAC guidance controls role lifecycle and assignment

The module SHALL describe roles as managed collections of permissions and address assignment, hierarchy, separation of duties, administrative roles, lifecycle review, role proliferation, self-grant prevention, and bounded delegation.

#### Scenario: A user requests a role change
- **GIVEN** a proposed assignment would grant permissions or delegate authority
- **WHEN** the role change is evaluated
- **THEN** the guidance requires an authorized workflow, separation constraints, and a check that the requester cannot grant authority beyond their own scope

### Requirement: ABAC guidance verifies attribute trust and freshness

The module SHALL cover subject, resource, action, and environment attributes, their authoritative sources and provenance, freshness, integrity, and safe handling of missing, conflicting, stale, or client-supplied values.

#### Scenario: An attribute conflicts with trusted state
- **GIVEN** a request contains a client-supplied tenant, role, classification, or other authorization attribute that conflicts with authoritative state
- **WHEN** an ABAC policy is evaluated
- **THEN** the trusted source takes precedence and the conflicting value cannot expand access
- **AND** the mismatch is handled according to the project's safe error and audit policy

### Requirement: ReBAC guidance constrains relationship evaluation and change

The module SHALL define relationship semantics between subjects and resources and address bounded traversal, inheritance, cycles, tenant boundaries, relationship creation and deletion, consistency, stale data, and revocation.

#### Scenario: An inherited relationship changes
- **GIVEN** access depends on a direct or inherited relationship that is removed or changed
- **WHEN** an access decision is made during or after propagation
- **THEN** the guidance requires an explicit consistency and revocation bound
- **AND** a test covers direct access, inherited access, and stale relationship data

### Requirement: Policy-as-code changes have a controlled lifecycle

The module SHALL treat policy changes as security-sensitive code changes with review, versioning, validation, allowed and denied regression tests, controlled rollout, safe failure, and rollback planning. It SHALL distinguish policy decision responsibilities from enforcement points where appropriate and require useful, privacy-conscious decision logs.

#### Scenario: A new policy version is rolled out
- **GIVEN** a candidate policy changes an allow or deny result
- **WHEN** the policy is reviewed and deployed
- **THEN** the guidance requires validation, regression evidence, an accountable approval, a bounded rollout, and a tested rollback or containment path
- **AND** policy-service failure cannot silently bypass enforcement

### Requirement: Object and tenant access is checked for every operation

The module SHALL address IDOR and broken object-level authorization by binding decisions to the specific subject, action, resource, and tenant. It SHALL cover reads, lists, searches, exports, batches, nested resources, mutations, object existence disclosure, query scoping, and mass assignment.

#### Scenario: A request names an object or tenant
- **GIVEN** a client supplies an object identifier or tenant value
- **WHEN** the service reads, lists, searches, exports, batches, or changes data
- **THEN** the service scopes the query and checks the requested action against authoritative ownership and tenant context
- **AND** client-controlled ownership, tenant, role, or permission fields cannot grant access

### Requirement: Privileged and indirect actions preserve the caller's authority boundary

The module SHALL cover horizontal and vertical escalation, self-service administration, invitations, role changes, impersonation, delegated administration, ownership transfer, administrative bypasses, service identities, background jobs, and confused-deputy risks. It SHALL require authorization when privileged actions actually execute, including asynchronous paths.

#### Scenario: A worker performs an operation on behalf of a requester
- **GIVEN** an asynchronous job or service identity acts for a user or tenant
- **WHEN** the job executes a privileged or resource-specific operation
- **THEN** the guidance requires the job to carry a verifiable, bounded authorization context or re-evaluate current authority
- **AND** the worker cannot use its broader service privileges to exceed the requester's permitted scope

### Requirement: Caching and operations preserve revocation and audit boundaries

The module SHALL explain stale authorization risks, concurrent changes, policy and membership revocation, bounded cache lifetimes, and cache keys or invalidation that account for identity, resource, action, tenant, relevant context, and policy version. Logs SHALL support diagnosis without exposing secrets or unnecessary sensitive attributes.

#### Scenario: A permission is revoked while a result is cached
- **GIVEN** a cached decision could outlive a permission, relationship, attribute, or policy change
- **WHEN** the project defines cache behavior
- **THEN** the guidance requires a documented freshness limit and invalidation or versioning strategy consistent with the revocation requirement
- **AND** tests cover both stale grants and stale denials

### Requirement: Examples and sources are reviewable and accurately scoped

The module SHALL include focused examples with allowed and denied cases, an authorization review or test matrix, and a code-review checklist. Pseudocode and platform-specific examples SHALL be labeled, sources SHALL identify titles, dates or versions where available, URLs, and supported claims, and no example SHALL be presented as verified production code without platform-specific verification.

#### Scenario: A developer applies an example
- **WHEN** a developer uses an example to review a consuming project
- **THEN** the example identifies its trust boundary, policy assumptions, allowed case, and denied case
- **AND** the developer is directed to verify platform behavior against current authoritative documentation
