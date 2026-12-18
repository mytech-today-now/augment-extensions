# PostgreSQL Specification

## Purpose

Provide project-agnostic PostgreSQL guidance for development and operations that is specific to the engine, version-aware, and available through the existing Augx module workflows.

## Requirements

### Requirement: PostgreSQL guidance is engine-specific and version-aware

The module SHALL explain PostgreSQL-specific development and operational behavior, condition recommendations on the project's supported server versions, client, extensions, and deployment model, and direct readers to shared SQL standards or broad database guidance where those sources already cover the topic.

#### Scenario: Apply guidance to a supported PostgreSQL version
- **WHEN** an agent uses the module for a PostgreSQL project
- **THEN** the rules cover PostgreSQL schemas and types, roles and privileges, row security, MVCC and transactions, locking and retries, indexes and plans, vacuuming, connections, migrations, recovery, observability, and tests
- **AND** the agent checks version-sensitive features against the project's supported server versions and deployment constraints

#### Scenario: Keep module boundaries clear
- **WHEN** guidance concerns SQL syntax shared across database engines or database design shared across storage systems
- **THEN** the PostgreSQL module refers readers to `coding-standards/sql` or `domain-rules/database` where appropriate
- **AND** it does not present PostgreSQL-specific behavior as portable SQL or generic database guidance

### Requirement: PostgreSQL module identity is discoverable through Augx

The module SHALL use the canonical ID `domain-rules/postgresql`, expose PostgreSQL search aliases through its manifest, and use existing CLI and generic terminal-manager behavior without a PostgreSQL-specific registry or menu branch.

#### Scenario: Search PostgreSQL aliases
- **WHEN** a user searches for PostgreSQL, Postgres, or the canonical module ID
- **THEN** `domain-rules/postgresql` is discoverable exactly once and can be listed, shown, and validated
- **AND** applicable SQL coding-standards results remain independently discoverable

#### Scenario: Browse and manage PostgreSQL guidance
- **WHEN** a user finds the module through the generic terminal manager and opens its details
- **THEN** the manager displays the module metadata and declared README, rule, and example assets as static text
- **AND** its existing link and unlink flow preserves unrelated module links and configuration

### Requirement: PostgreSQL module assets are accurate and safe to consume

The module SHALL keep its manifests, documentation, declared file inventory, and exact recursive character count consistent, and SHALL use safe static examples with dated authoritative PostgreSQL references.

#### Scenario: Validate module metadata and assets
- **WHEN** the repository validates the complete module
- **THEN** validation accepts matching metadata, present declared assets, and the exact recursive character count
- **AND** validation reports incomplete metadata or a missing declared asset

#### Scenario: Read examples without operating a database
- **WHEN** a user reads or browses a PostgreSQL example
- **THEN** it uses fictional identifiers and safe sample values, states relevant version or environment assumptions, and does not require a live server
- **AND** any operation that can modify data or affect availability is clearly marked
- **AND** version-sensitive claims link to authoritative PostgreSQL documentation checked on a stated date
