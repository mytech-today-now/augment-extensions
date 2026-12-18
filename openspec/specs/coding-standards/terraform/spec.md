# Terraform Coding Standards Specification

## Purpose

The Terraform coding-standards capability gives teams reusable, provider-neutral HCL and Terraform guidance for authoring, reviewing, testing, and maintaining infrastructure configurations.

## Requirements

### Requirement: Canonical Terraform standards module
The repository SHALL provide a self-contained module at augment-extensions/coding-standards/terraform with canonical ID coding-standards/terraform, manifest name terraform-standards, display name Terraform Coding Standards, version 1.0.0, and coding-standards type. Its metadata, declared assets, documentation, and recursive character count SHALL agree.

#### Scenario: Discover and validate the canonical module
- **WHEN** a user lists, searches for Terraform or HCL, shows, or validates the module
- **THEN** Augx SHALL resolve the canonical ID and expose its synchronized identity, tags, declared files, and valid character count
- **AND** Terraform, HashiCorp Terraform, HCL, and manifest-name searches SHALL return the same canonical module

### Requirement: Provider-neutral Terraform and HCL guidance
The module SHALL provide actionable guidance for HCL organization, version and dependency management, module interfaces, state and secrets, reviewed plans, safe refactoring, validation, testing, and operations without making one provider, backend, workflow, or version mandatory.

#### Scenario: Apply standards across providers
- **WHEN** an agent applies the module to a Terraform project
- **THEN** it SHALL treat the project's supported Terraform and provider versions, architecture, backend, security controls, and delivery policy as authoritative
- **AND** provider-specific behavior SHALL be directed to that provider's current primary documentation

### Requirement: Examples remain static and reviewable
The module SHALL provide small, clearly scoped Terraform examples with explicit prerequisites and limitations, using placeholders and no credentials, customer data, live account identifiers, or production endpoints.

#### Scenario: Browse or validate an example
- **WHEN** a user browses, links, or validates the module
- **THEN** Augx SHALL present examples as static text and SHALL NOT execute Terraform, install providers, read credentials, contact a provider, access a backend, or change infrastructure

### Requirement: Generic CLI and GUI expose Terraform guidance
The module SHALL use existing manifest-driven CLI discovery and GUI workflows for searching, inspecting metadata, browsing README, rules and examples, linking, unlinking, and refreshing displayed linked state.

#### Scenario: Inspect and manage Terraform guidance
- **GIVEN** the module is available in the repository or installed package
- **WHEN** a user searches for and manages Terraform guidance in the CLI or GUI
- **THEN** Augx SHALL expose the canonical identity and static assets
- **AND** cancellation, declined confirmation, repeated operations, invalid selections, and failures SHALL preserve unrelated project configuration and links

### Requirement: Catalogs and installed package retain module identity
Maintained inventories, generated catalogs, and the installed package SHALL expose the canonical module and its browseable assets consistently.

#### Scenario: Use the installed package
- **WHEN** the package consumer verifier discovers and browses the Terraform module
- **THEN** its identity, declared inventory, validation result, search aliases, and static GUI assets SHALL agree with the source module
