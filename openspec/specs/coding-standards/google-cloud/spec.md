# coding-standards/google-cloud Specification

## Purpose

Provide project-agnostic, cross-language Google Cloud guidance for resource boundaries, identity, reliability, data protection, infrastructure changes, operations, and cost. Help coding agents and engineers apply platform practices alongside each workload's approved architecture, policies, language standards, and change process.

## Requirements

### Requirement: Canonical manifest identity and inventory

The module SHALL use canonical ID `coding-standards/google-cloud`, manifest name `google-cloud-standards`, display name `Google Cloud Coding Standards`, and the current coding-standards module conventions. Its manifest and metadata SHALL agree on identity, version, tags, complete file inventories, and exact recursive character counts.

#### Scenario: Discover and validate the module

- **WHEN** Augx discovers and validates `coding-standards/google-cloud`
- **THEN** the module SHALL expose its synchronized metadata, flat rules, examples, documentation, and exact character count
- **AND** CLI list, search, show, and validate SHALL resolve the canonical module

### Requirement: Cross-language platform identity and aliases

The module SHALL NOT declare a programming language or source extension mapping. Search tags SHALL include Google Cloud, Google Cloud Services, GCP, and GCS. Documentation SHALL clarify that GCS can also mean the Cloud Storage service.

#### Scenario: Search platform aliases

- **WHEN** a user searches case-insensitively for the canonical ID, manifest name, Google Cloud, Google Cloud Services, GCP, or GCS
- **THEN** every query SHALL find the same canonical Google Cloud module

### Requirement: Guidance is cross-language and sensitive to workload context

The module SHALL cover applicable Google Cloud resource hierarchy and project boundaries, least-privilege IAM and service accounts, ADC and workload identity federation, SDK and API reliability, data protection, resilience, infrastructure changes, operations, observability, and cost. It SHALL make recommendations conditional on the workload, organization policy, region, service, API and SDK version, and selected infrastructure tool.

#### Scenario: Apply guidance to a Google Cloud workload

- **GIVEN** an agent is working on a Google Cloud workload
- **WHEN** it applies the module
- **THEN** it SHALL pair platform guidance with the consuming project's actual language and framework standards
- **AND** service-specific or version-sensitive advice SHALL link to current primary documentation
- **AND** the consuming project's approved architecture, data classification, compliance requirements, and change process SHALL remain authoritative

### Requirement: Examples are static and safely reviewable

The module SHALL include useful static examples that use placeholders and grant no unnecessary access. Example documentation SHALL identify service-specific assumptions, limitations, and review needs.

#### Scenario: Browse or validate a module example

- **WHEN** a user browses, links, packages, or validates the module
- **THEN** Augx SHALL treat examples as static text and SHALL NOT execute them, access credentials, call Google Cloud APIs, or change cloud resources
- **AND** browsing or linking SHALL NOT require a Google account, authenticated `gcloud` configuration, a billable project, or an installed Google SDK

### Requirement: Existing CLI and GUI paths manage the module independently

The module SHALL use the existing manifest-driven CLI and GUI discovery, search, browsing, linking, and unlinking paths without a Google Cloud-specific registry or menu entry.

#### Scenario: Browse and independently manage Google Cloud guidance

- **GIVEN** Augx discovers `coding-standards/google-cloud`
- **WHEN** a user searches for or browses it in the CLI or `augx gui`
- **THEN** Augx SHALL show accurate canonical metadata and expose its README, rules, and examples as static text
- **AND** linking or unlinking SHALL preserve unrelated modules, pinned versions, custom fields, and project scope
- **AND** invalid configuration, missing assets, path escape attempts, cancellation, and link failures SHALL not be reported as successful changes

### Requirement: Catalogs and the installed package describe the module

The curated root catalog, generated CLI catalog, README, coding-standards OpenSpec index, and package verifier SHALL agree with the discovered module inventory.

#### Scenario: Verify a packed consumer

- **WHEN** the package verifier installs a freshly packed Augx artifact into a disposable consumer
- **THEN** that consumer SHALL discover, search, validate, and browse every declared Google Cloud asset using files from the installed package
- **AND** the installed GUI SHALL independently link and unlink the module while preserving unrelated project configuration

### Requirement: Verification stays offline

Module validation and integration coverage SHALL not require cloud credentials or execute an example.

#### Scenario: Validate module evidence

- **WHEN** repository checks validate the Google Cloud module
- **THEN** automated checks SHALL cover metadata, inventories, character counts, aliases, CLI and GUI behavior, safe failure cases, catalogs, and installed package contents
- **AND** reports SHALL distinguish local static or automated evidence from manual terminal use and live Google Cloud behavior
