# Privacy Engineering and Data Protection Specification

## Purpose

This capability provides static, source-backed privacy engineering guidance that helps project teams review personal-data processing across its lifecycle while leaving legal applicability and implementation choices to the consuming project's facts and owners.

## Requirements

### Requirement: Privacy engineering guidance is static, source-backed, and project-agnostic

The `domain-rules/data-protection` module SHALL provide project-agnostic guidance for purpose, data flows, minimization, personal and sensitive data, identifiability, retention, sharing, rights requests where applicable, breach readiness, governance, and verification. It SHALL link dated primary sources for legal or technical claims and distinguish law, standards, contracts, and recommended engineering practice.

#### Scenario: Review privacy decisions across the lifecycle

- **GIVEN** a team uses the module to plan or change personal-data processing
- **WHEN** it follows the numbered rules
- **THEN** it can identify purpose, ownership, data flows, fields, recipients, copies, access, retention triggers, deletion paths, rights handling, incident escalation, and review evidence
- **AND** jurisdiction-specific obligations remain conditional on the project's facts and current law

#### Scenario: Keep examples static and synthetic

- **GIVEN** an agent or user links, searches, shows, or browses the module
- **WHEN** it reads a rule or example
- **THEN** Augx displays static content and does not contact a provider, execute an example, process real personal data, install dependencies, or change an external system
- **AND** examples use only fictional values and explain their limits

### Requirement: Privacy guidance does not choose project legal or implementation decisions

The module SHALL not determine a consuming project's architecture, vendor, jurisdiction, lawful basis, retention period, or incident-notification deadline. It SHALL not claim legal compliance or provide legal advice. Applicability depends on project facts and current law.

#### Scenario: Keep legal applicability conditional

- **GIVEN** a team considers a legal or regulatory topic in the module
- **WHEN** it determines whether an obligation applies
- **THEN** it uses current law and the project's facts, including location, roles, data, purpose, and contracts
- **AND** it obtains qualified advice when interpretation is uncertain

### Requirement: Preserve separate implementation guidance

The module SHALL remain distinct from `coding-standards/data-protection` and complement its implementation practices.

#### Scenario: Preserve separate implementation guidance

- **GIVEN** both `domain-rules/data-protection` and `coding-standards/data-protection` are available
- **WHEN** a user selects guidance for privacy governance and technical implementation
- **THEN** each canonical ID and scope remains distinct
- **AND** this domain-rules module complements implementation-specific classification, encryption, key, tokenization, deletion, and logging practices
