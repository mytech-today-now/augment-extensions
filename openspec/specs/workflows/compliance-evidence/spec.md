# compliance-evidence Specification

## Purpose

Provides static, project-agnostic guidance for organizing security-control evidence while keeping authority, applicability, handling requirements, and conclusions grounded in the consuming organization's approved process.

## Requirements

### Requirement: Evidence scope and authority stay explicit

The workflow SHALL direct users to record the selected control or assessment reference, applicable version, scope and period, accountable roles, local applicability decision, and authority source.

#### Scenario: Applicability decision is missing
- **GIVEN** a selected assessment reference has no recorded applicability decision
- **WHEN** the authorized decision owner is not known or has not decided
- **THEN** the record identifies the missing decision and requested owner without inventing a mapping or treating applicability as approved

### Requirement: Evidence plans preserve claim boundaries

The workflow SHALL plan evidence against a specific claim and period, distinguish design evidence from evidence of operation, and record the intended source, collection boundary, review method, and known limitations.

#### Scenario: An artifact does not establish operation
- **GIVEN** a document describes a planned safeguard but contains no observation of its operation
- **WHEN** a reviewer assesses a claim about operating behavior
- **THEN** the workflow records the document's limited relevance and leaves operating effectiveness unverified

### Requirement: Evidence provenance and handling are recorded

The workflow SHALL keep sensitive evidence in an organization-approved location, use only permitted references, and capture source, collector, collection time, method, scope, transformations, and locally required integrity details without overstating what they prove.

#### Scenario: Sensitive source evidence is referenced
- **GIVEN** an evidence item contains sensitive information
- **WHEN** a team records it for assessment
- **THEN** the workflow directs the team to retain it in an approved system and record only an authorized reference and necessary metadata

### Requirement: Review outcomes and follow-up preserve uncertainty

The workflow SHALL record evidence quality and freshness, uncertainty, conflicts, missing items, an owner for follow-up, and the limits of any audit report or handoff.

#### Scenario: Evidence is incomplete for the claim
- **GIVEN** a requested source is unavailable or does not cover the stated period
- **WHEN** a reviewer evaluates the claim
- **THEN** the outcome identifies the gap, scope, limitation, and follow-up owner without reporting an assumption as a pass

### Requirement: Examples are synthetic and non-evidentiary

The module's examples SHALL use fictional values and clearly state that they are not audit evidence, approval records, control results, or proof of compliance.

#### Scenario: A reader adapts a synthetic example
- **GIVEN** a reader opens a module example
- **WHEN** the example is used to understand or adapt the workflow
- **THEN** its labels and content make clear that all values are fabricated and no real assessment or approval is represented
