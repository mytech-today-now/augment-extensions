# Spec Delta

## Purpose

This capability gives teams a reusable, evidence-based process for reviewing architecture against least privilege, defense in depth, and zero trust. It helps reviewers state scope, uncertainty, design findings, decisions, and follow-up without claiming that guidance proves security or compliance.

## ADDED Requirements

### Requirement: Review scope and evidence are explicit
The module SHALL guide reviewers to select a proportionate review scope, record the evidence actually examined, and identify unknown or conflicting evidence. It SHALL explain when a lightweight triage record is sufficient and SHALL NOT require live-system access or intrusive testing as ordinary architecture-review steps.

#### Scenario: A material architecture change is reviewed
- **WHEN** a reviewer assesses a new system, major change, sensitive data flow, new trust boundary, privileged capability, or material identity change
- **THEN** the guidance directs the reviewer to record scope, triggers, evidence sources, and limitations

#### Scenario: A change does not need a full review
- **WHEN** the consuming project determines that a change has limited architecture impact
- **THEN** the guidance supports recording the triage rationale and any follow-up conditions without imposing a universal threshold

### Requirement: Architecture context and evidence status are mapped
The module SHALL guide reviewers to map system boundaries, assets and data, components and dependencies, actors and identities, interfaces, data and control flows, trust boundaries, deployment zones, privileged paths, and material assumptions. It SHALL distinguish observed facts, design claims, assumptions, open questions, and unverified areas.

#### Scenario: A material path is absent from supplied diagrams
- **WHEN** the reviewer finds a missing, incomplete, or conflicting architecture representation
- **THEN** the record identifies the affected boundary or path and marks the evidence gap or conflict instead of treating the diagram as complete

#### Scenario: A design claim lacks corroborating evidence
- **WHEN** a control is described but its placement or behavior is not supported by examined evidence
- **THEN** the reviewer records it as a claim or unverified area rather than as an observed control

### Requirement: Least privilege is assessed at enforcement points
The module SHALL guide reviewers to assess human and workload identities, administrative and service access, permissions, data access, tenant separation, network reachability, privileged operations, and alternate or emergency paths. It SHALL consider ownership, grant and revocation, scope and duration, applicable separation of duties, compromise impact, enforcement points, and bypass paths without requiring a particular control technology.

#### Scenario: A workload identity has broad access
- **WHEN** the reviewer examines a workload identity with access beyond its described task
- **THEN** the guidance prompts examination of the access rationale, scope, lifecycle, enforcement point, compromise impact, and locally appropriate risk decision

#### Scenario: A temporary or emergency path exists
- **WHEN** the architecture includes just-in-time access, break-glass access, or another alternate path
- **THEN** the reviewer assesses its authorization, scope, duration, monitoring evidence, and interaction with ordinary enforcement without treating a named mechanism as universally required

### Requirement: Defense in depth considers independent failure paths
The module SHALL guide reviewers to connect material preventive, detective, and recovery controls to the risks they address, their architectural locations, dependencies, supporting evidence, and relevant failure or compromise scenarios. It SHALL NOT treat control count alone as evidence of defense in depth.

#### Scenario: Multiple controls share a dependency
- **WHEN** layers depend on the same identity, policy, network, or management plane
- **THEN** the review records the shared failure mode and considers the impact of bypass, degradation, compromise, and recovery

#### Scenario: A claimed layer has no supporting evidence
- **WHEN** a control is listed but the reviewer cannot establish its behavior or dependency
- **THEN** the review marks the claim or evidence gap and does not count it as demonstrated independent protection

### Requirement: Zero trust principles are assessed in context
The module SHALL guide reviewers to assess explicit and appropriately scoped access decisions for relevant users, services, devices, workloads, and resources. It SHALL NOT treat network location or trusted-zone membership alone as sufficient authorization, and SHALL NOT require a product, vendor, network redesign, or continuous reevaluation pattern that does not fit the architecture and local policy.

#### Scenario: A request is trusted because of network location
- **WHEN** an access path relies on zone membership or network location without a resource-relevant authorization decision
- **THEN** the review records the affected path and examines its identity, policy decision, enforcement point, and local risk context

#### Scenario: Access decisions use changing context
- **WHEN** the architecture uses device, workload, session, or other context in access decisions
- **THEN** the reviewer examines the relevance, scope, enforcement, and failure behavior of those signals and whether repeated evaluation fits local policy

### Requirement: Findings and decisions preserve uncertainty and local authority
The module SHALL define an adaptable finding record with scope, principle, evidence source, scenario and potential impact, confidence, assumptions, unanswered questions, options or recommendation, owner and status when known, follow-up evidence, residual risk, and applicable local decision or exception references. It SHALL use consuming-project terms when available and SHALL NOT impose a universal risk score, severity, approval chain, deadline, or retention period.

#### Scenario: Evidence supports a design weakness
- **WHEN** examined evidence supports a plausible failure path caused by an architectural weakness
- **THEN** the finding records the evidence, scenario, impact, confidence, options, and residual-risk decision reference without overstating certainty

#### Scenario: The reviewer cannot confirm a control
- **WHEN** evidence is missing or a claim cannot be verified from the review material
- **THEN** the record identifies a question or unverified claim separately from a confirmed weakness and names useful follow-up evidence when known

### Requirement: Examples and limitations are safe and explicit
The module SHALL mark example systems, people, data, evidence, and findings as synthetic. It SHALL direct users to follow the consuming project's classification, access, retention, disclosure, and incident procedures. It SHALL state that static guidance does not perform a review, authorize activity, access systems, enforce policy, certify compliance, or prove security.

#### Scenario: A reader applies the workflow to a real system
- **WHEN** the reader handles architecture evidence or records findings
- **THEN** the guidance refers them to the consuming project's policies and does not authorize activity against systems or assets

#### Scenario: A reader interprets a review outcome
- **WHEN** a review record states an outcome or decision
- **THEN** the outcome describes its scope and limitations and is not presented as a security guarantee or compliance certification
