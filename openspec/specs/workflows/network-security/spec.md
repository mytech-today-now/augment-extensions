# workflows/network-security Specification

## Purpose

Provides reusable, evidence-oriented guidance for deciding and maintaining necessary network reachability and service-to-service controls. It supports locally authorized design and review without operating a consuming project's network.

## Requirements

### Requirement: Review scope and evidence are explicit
The workflow SHALL guide reviewers to define the system boundary, accountable owners, authorization, applicable local policies, assumptions, constraints, evidence sources, and review scope. It SHALL distinguish verified facts, design claims, assumptions, and unknowns, and SHALL leave local authority, privacy, records, and incident requirements to the consuming project.

#### Scenario: Start a scoped network review
- **WHEN** a team opens a network-control review
- **THEN** its record identifies the reviewed boundary, owner, authority, relevant policy, evidence sources, assumptions, and exclusions
- **AND** unverified claims and material unknowns remain visibly distinct from observed facts

### Requirement: Relevant network flows and decisions are recorded
The workflow SHALL provide adaptable fields for important allowed, denied, and intentionally absent flows, including source and destination zone or identity, direction, protocol and port, purpose, data sensitivity, owner, decision, enforcement point, evidence, validation status, and review status. Teams SHALL use only fields useful and authorized for their context.

#### Scenario: Review a proposed service flow
- **WHEN** a proposed or existing flow is included in the review
- **THEN** the record captures the purpose, source, destination, direction, protocol and port, local decision, responsible owner, and supporting evidence that applies
- **AND** a meaningful denied or intentionally absent path is recorded when it clarifies the boundary

### Requirement: Segmentation decisions account for relevant paths and dependencies
The workflow SHALL guide least-reachability decisions across applicable ingress, egress, east-west, management, control-plane, and recovery paths, including blast radius, shared dependencies, routing, name resolution, failover, and exceptions. It SHALL describe network zones as context-dependent controls, not guarantees or substitutes for service identity and authorization.

#### Scenario: Review a proposed segment boundary
- **WHEN** a team proposes or changes a network boundary
- **THEN** the review traces the affected allowed and denied paths, dependencies, failure paths, and enforcement points
- **AND** it states how service identity and application authorization are handled separately from network reachability

### Requirement: Firewall policy decisions have an accountable lifecycle
The workflow SHALL cover the applicable lifecycle from need and ownership through review, authorized deployment, validation, monitoring, recertification, and retirement. It SHALL prompt consideration of scope, rationale, rule order, statefulness, translation, logging, broad or shadowed rules, stale rules, exceptions, rollback, and evidence, without prescribing universal approval roles or numerical thresholds.

#### Scenario: Review a broad or stale rule
- **WHEN** a rule is broad, duplicated, shadowed, unowned, or no longer justified
- **THEN** the review records its purpose, actual scope, owner, applicable evidence, and locally authorized disposition
- **AND** any proposed change has a validation and rollback path consistent with local change control

### Requirement: Service-to-service controls distinguish reachability from authority
The workflow SHALL guide review of service identity, authentication, operation-level authorization, encrypted transport and certificate lifecycle, discovery and name resolution, allowed callers and destinations, egress, conditional gateways or service meshes, secrets, failure behavior, and observability. It SHALL distinguish a network allow decision from authentication and authorization decisions.

#### Scenario: Reachable service rejects an unauthorized operation
- **WHEN** a network path permits a caller to reach a service
- **THEN** the design separately identifies how the service authenticates the caller and authorizes the requested operation
- **AND** transport, identity lifecycle, discovery, failure, and relevant evidence are recorded for the path

### Requirement: Validation evidence is authorized and bounded
The workflow SHALL recommend validation suited to local authority and environment, such as configuration review, staged change, policy-as-code checks, and synthetic fixtures. It SHALL capture expected allowed and denied behavior, prerequisites, success evidence, failure handling, rollback, and residual uncertainty, and SHALL NOT represent static review or synthetic checks as proof of production enforcement.

#### Scenario: Validate a proposed policy change
- **WHEN** a team prepares to validate a network-control change
- **THEN** the plan identifies the authorized environment and method, expected allow and deny outcomes, evidence, failure handling, and rollback owner
- **AND** a static review or synthetic fixture is reported only as evidence for that review or fixture

#### Scenario: Active validation is outside the granted authority
- **WHEN** the proposed validation would access, scan, probe, or capture traffic from a live system without explicit local authorization
- **THEN** the workflow directs the team to stop that activity and obtain the required authorization or select an approved non-live method

### Requirement: Network controls are maintained through operations and review
The workflow SHALL guide teams to preserve change history and ownership, monitor relevant logs and drift, support incident handoff, revisit controls under local review policy or after material technology and topology changes, and revise or retire controls when their purpose or evidence changes.

#### Scenario: A topology change invalidates a flow decision
- **WHEN** a service, route, identity, dependency, or recovery path changes materially
- **THEN** an accountable owner revisits affected flow and rule records, evidence, and validation assumptions
- **AND** the team records a locally authorized update, exception, or retirement decision

### Requirement: The workflow is available through canonical Augx discovery and browsing
The module SHALL use the canonical ID `workflows/network-security` and declare valid contained guidance files and GUI assets so canonical Augx discovery, search, show, validation, generic GUI listing, details, browsing, linking, unlinking, and packaging can expose it once. Linking or browsing SHALL provide static guidance only and SHALL NOT configure, scan, monitor, or enforce network controls.

#### Scenario: Find and browse the workflow
- **WHEN** a user searches for network security, segmentation, a firewall, or the canonical module ID
- **THEN** the workflow appears once under Workflows and its declared Markdown guidance is available through show and generic GUI browsing
- **AND** link and unlink use existing behavior without initiating network operations

#### Scenario: Module metadata is not browsable guidance
- **WHEN** a malformed module manifest lists `module.json` or `metadata.json` as a GUI asset
- **THEN** the generic asset resolver excludes those metadata files from the browsable guidance list
- **AND** they are not presented as module content in the GUI
