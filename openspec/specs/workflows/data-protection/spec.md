# workflows/data-protection Specification

## Purpose

Provide a project-agnostic process for applying an organization's approved data classification scheme, mapping and minimizing data flows, selecting and verifying safeguards, and coordinating suspected data leaks through authorized roles.

## Requirements

### Requirement: Ownership and classification use local authority

The workflow SHALL guide teams to identify accountable owners and purposes, apply the consuming organization's approved classification scheme, and record missing decisions for authorized resolution. It SHALL not invent universal labels or treat a missing owner or scheme as approval.

#### Scenario: Classify using an approved local scheme

- **GIVEN** an owner and an approved classification scheme are available
- **WHEN** a team inventories data types, purposes, trust boundaries, derived data, and copies
- **THEN** the team applies that local scheme and records the accountable decision and scope
- **AND** labels are not generalized into a universal classification policy

#### Scenario: Owner or approved scheme is missing

- **GIVEN** an owner or approved classification scheme cannot be identified
- **WHEN** the team reviews the proposed data use
- **THEN** the missing decision is recorded and assigned for authorized resolution
- **AND** the workflow does not invent a label or present the use as approved

### Requirement: Data flows and minimization include relevant copies

The workflow SHALL guide teams to map data processing, destinations, copies, third parties, deletion paths, and AI surfaces when present. It SHALL prompt minimization and record unknown paths without inventing purposes or retention periods.

#### Scenario: Map and minimize data flows

- **GIVEN** a purpose has been approved for a system or project
- **WHEN** the team traces collection through processing, storage, transmission, logs, copies, providers, and deletion
- **THEN** each known destination and unresolved path is recorded
- **AND** fields, access, recipients, detail, or copies without a supported purpose are challenged

### Requirement: Safeguard decisions and verification retain evidence limits

The workflow SHALL tie safeguards and exceptions to local policy, purpose, sensitivity, boundaries, threats, and operational capability. It SHALL require evidence scoped to the claim and preserve gaps, failures, partial results, exceptions, and residual risk as unresolved when they are not verified.

#### Scenario: Select controls and record exceptions

- **GIVEN** the relevant policy, purpose, sensitivity, boundaries, threats, and operational limits are known
- **WHEN** the team selects safeguards or considers an exception
- **THEN** the control owner, scope, rationale, evidence, exception authority, review point, and residual risk are recorded
- **AND** a request, plan, or undocumented deviation is not treated as approval or proof of protection

#### Scenario: Verify intended and observed behavior

- **GIVEN** a control is selected for a data path
- **WHEN** an authorized reviewer checks design evidence and available operational behavior
- **THEN** the reviewer records scope, expected behavior, observed result, evidence reference, and limits
- **AND** missing, stale, partial, failed, or out-of-scope evidence remains unverified or unresolved

### Requirement: Suspected data leaks use authorized response and escalation

The workflow SHALL guide data-specific scoping, proportionate authorized containment, evidence preservation, incident escalation, recovery checks, and reassessment. It SHALL not determine legal duties, external notifications, or provide a functioning incident-response service.

#### Scenario: Coordinate a suspected data leak

- **GIVEN** data may still be exposed or may have crossed an approved boundary
- **WHEN** an authorized operator can take a proportionate containment action under local procedures
- **THEN** necessary containment and prompt escalation to the established incident authority are not delayed for worksheet completion
- **AND** data, people, systems, trust boundaries, downstream copies, facts, unknowns, and evidence references are scoped for authorized responders
- **AND** legal decisions, external communications, and irreversible actions follow the consuming organization's authorized process

#### Scenario: Reassess after relevant changes

- **GIVEN** a purpose, data source, provider, flow, control, incident, or policy changes
- **WHEN** the project reviews the data-protection workflow record
- **THEN** the affected decisions and evidence are reassessed by their assigned owners
