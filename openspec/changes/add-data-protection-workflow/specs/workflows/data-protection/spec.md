# workflows/data-protection Specification

## Purpose

Guide teams through authorized data ownership and classification decisions, data-flow minimization, safeguard selection, evidence-based verification, and a data-specific handoff for suspected leaks.

## ADDED Requirements

### Requirement: Classification follows the consuming organization's approved scheme

The workflow SHALL identify accountable purpose and classification roles and guide users to apply the current scheme and handling rules approved by the consuming organization. It SHALL NOT invent universal labels or treat a missing owner or scheme as approval.

#### Scenario: Classification authority is missing

- **WHEN** a project has no accessible approved scheme or accountable owner
- **THEN** the workflow directs the team to record the gap, limit unsupported new exposure where authorized, and seek an authorized decision
- **AND** it SHALL NOT assign an invented label

### Requirement: Data flows and minimization include meaningful copies

The workflow SHALL guide teams to map collection, transformation, storage, transmission, logging, export, analysis, backup, replication, third parties, derived data, and deletion as applicable. It SHALL include AI-related surfaces only when present and SHALL help owners challenge each field and copy against an approved purpose.

#### Scenario: A new AI data surface is present

- **WHEN** the reviewed system sends data through prompts, retrieved context, model inputs or outputs, embeddings, tool results, telemetry, caches, or provider processing
- **THEN** the workflow asks the team to record applicable surfaces, boundaries, owners, and copies
- **AND** it SHALL NOT assume an AI surface exists in every project

### Requirement: Controls and exceptions are owned and scoped

The workflow SHALL connect selected safeguards to local policy, purpose, sensitivity, threat, trust boundary, and operational capability. Exceptions SHALL identify an authorized owner, rationale, scope, review point, compensating controls, evidence, and residual risk. An undocumented request SHALL NOT be treated as approval.

#### Scenario: A control cannot be applied or verified

- **WHEN** a needed control is unavailable or its behavior cannot be verified
- **THEN** the workflow directs the team to record the affected path, gap, interim handling, decision owner, and escalation
- **AND** it SHALL NOT describe the control as present or passed

### Requirement: Verification claims stay within evidence scope

The workflow SHALL guide reviewers to compare design intent with observed behavior and record the check method, scope, result, evidence reference, reviewer, and limits. It SHALL distinguish confirmed, partial, failed, and unverified outcomes and include relevant access, logging, retention, deletion, backup, provider, and boundary checks.

#### Scenario: Evidence does not cover downstream copies

- **WHEN** the available check covers a primary store but not its logs, exports, backups, or providers
- **THEN** the workflow records that limitation and does not claim coverage of the omitted copies

### Requirement: Suspected leaks use authorized response and escalation

The workflow SHALL direct authorized, proportionate containment when exposure may still be occurring, data-specific scope and evidence preservation, escalation through local incident, security, and privacy authorities, and controlled recovery. It SHALL NOT delay necessary authorized containment for documentation or make autonomous legal or external notification decisions.

#### Scenario: A leak may still be occurring

- **WHEN** responders have a credible indication that data remains exposed
- **THEN** the workflow directs an authorized operator to use an available proportionate containment path and promptly notify the designated authority
- **AND** it directs data-flow documentation to continue without delaying necessary containment
- **AND** external communications and legal conclusions remain with the organization's authorized process

### Requirement: The module uses standard manifest-driven terminal manager flows

The module SHALL declare a valid canonical workflow manifest, contained documentation assets, and optional dependencies. Standard CLI and GUI discovery SHALL support search, details, static browsing, and reversible link management without a data-protection-specific GUI registry or execution behavior.

#### Scenario: A consuming project browses the workflow

- **WHEN** the installed CLI discovers the module from its manifest
- **THEN** the canonical ID and useful aliases are searchable
- **AND** each declared GUI asset is browsable as static text
- **AND** linking and unlinking preserve unrelated consumer configuration
