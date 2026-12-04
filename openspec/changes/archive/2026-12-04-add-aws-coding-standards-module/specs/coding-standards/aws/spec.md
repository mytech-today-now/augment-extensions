# coding-standards/aws Specification

## Purpose

The AWS coding-standards capability provides independently discoverable, project-agnostic, cross-language guidance for building and operating workloads on Amazon Web Services. It complements language-specific modules and leaves consuming project architecture, compliance obligations, language and SDK versions, and infrastructure tooling authoritative.

## ADDED Requirements

### Requirement: Canonical and self-contained AWS standards module

The AWS standards module SHALL use canonical ID `coding-standards/aws`, manifest name `aws-standards`, display name `AWS Coding Standards`, version `1.0.0`, and the repository's coding-standards module conventions. Its synchronized metadata SHALL describe AWS as a cross-language platform and SHALL NOT classify it as a programming language.

#### Scenario: Discover and validate the AWS module

- **WHEN** Augx discovers and validates `coding-standards/aws`
- **THEN** the module SHALL expose synchronized identity, version, tags, file inventories, documentation, and exact recursive character counts
- **AND** the module SHALL be available through normal CLI list, search, show, and validate commands
- **AND** case-insensitive AWS aliases and declared AWS tags SHALL find the canonical module

### Requirement: AWS guidance respects project baselines

The module SHALL provide actionable cross-language guidance for identity, SDK use, data protection, resilience, infrastructure changes, operations, and cost while preserving the consuming project's approved architecture, security and compliance requirements, deployment process, language, SDK, and infrastructure tool.

#### Scenario: Apply AWS guidance to a project

- **WHEN** an agent uses the module for an AWS task
- **THEN** it SHALL favor temporary role or federated credentials, scoped permissions, safe retries and idempotency, protected data, tested recovery, reviewed infrastructure changes, and observable cost and operations
- **AND** it SHALL NOT require one AWS service, region, SDK, language, or infrastructure tool for every workload
- **AND** service-specific and version-sensitive advice SHALL point to current primary AWS documentation

### Requirement: Examples are static and safely reviewable

The module SHALL include small, complete, static examples that demonstrate scoped access and safe infrastructure defaults without credentials, real account identifiers, customer data, or live system endpoints.

#### Scenario: Browse or validate an AWS example

- **WHEN** a user browses, links, or validates the AWS module
- **THEN** Augx SHALL treat example files as static content and SHALL NOT execute them, install AWS tools, access credentials, contact AWS, or change cloud resources
- **AND** example documentation SHALL state assumptions and require review against the consuming environment before use

### Requirement: Generic CLI and GUI paths expose AWS guidance

The AWS module SHALL use existing manifest-driven CLI and GUI discovery, browsing, linking, and unlinking behavior without an AWS-specific registry or menu entry.

#### Scenario: Browse and manage AWS guidance

- **GIVEN** Augx discovers `coding-standards/aws`
- **WHEN** a user searches for or browses the module in `augx gui`
- **THEN** the manager SHALL show the canonical identity and useful metadata and offer its README, rules, and examples as static files
- **AND** linking, unlinking, cancellation, repeated operations, and state refresh SHALL preserve unrelated project configuration and linked modules

### Requirement: Package and catalogs expose the canonical AWS module

The maintained catalog, generated CLI catalog, README listing, and installed package consumer SHALL expose the same canonical AWS module and synchronized assets.

#### Scenario: Inspect the installed package

- **WHEN** the package is built and checked in an isolated consumer
- **THEN** discovery, validation, metadata, declared files, and recursive character counts SHALL match the source module
- **AND** the installed GUI manager SHALL be able to search, inspect, link, and unlink the AWS module using its existing prompt seam
