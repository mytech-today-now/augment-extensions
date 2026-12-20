# domain-rules/mongodb Specification

## Purpose

Provides project-agnostic, version-aware MongoDB guidance through a canonical Augx module with explicit boundaries for MongoDB Server, Atlas services, and other compatible products.

## Requirements

### Requirement: MongoDB guidance is version and product scoped
The module SHALL identify the MongoDB Server documentation version used for its claims and require consumers to check version, feature compatibility version, edition, topology, and deployment constraints. It SHALL distinguish Atlas services and other compatible products from MongoDB Server behavior.

#### Scenario: Apply version-sensitive Server guidance
- **WHEN** a consumer applies a MongoDB feature whose availability or behavior depends on version or topology
- **THEN** the module directs the consumer to the matching Server documentation and identifies relevant constraints
- **AND** it does not present a version-specific claim as universal behavior

#### Scenario: Apply guidance to Atlas or a compatible product
- **WHEN** a consumer uses Atlas or another product with MongoDB API compatibility
- **THEN** the module requires confirmation against that product's current feature, tier, edition, and operational documentation
- **AND** it does not imply identical behavior or guarantees across products

### Requirement: MongoDB guidance covers engine-specific development and operations
The module SHALL provide MongoDB-specific guidance for BSON and document design, validation, queries and aggregation, indexes and query plans, atomicity and transactions, read and write concerns, retry handling, security, drivers and connections, migrations, replication and sharding, backups and recovery, monitoring, diagnostics, and testing.

#### Scenario: Review a MongoDB application change
- **WHEN** an agent uses the module to design or review MongoDB application behavior
- **THEN** the module guides the agent to check the document model, query shape, indexes, validation, concurrency guarantees, and failure handling relevant to the change
- **AND** it keeps driver, ORM, provider, topology, and deployment policy choices with the consuming project

#### Scenario: Review a MongoDB operations change
- **WHEN** an agent uses the module to review a migration, topology, backup, recovery, or monitoring change
- **THEN** the module directs the agent to the applicable version and product requirements and asks for observable recovery or operational evidence
- **AND** it does not claim that static guidance proves live service behavior

### Requirement: MongoDB module metadata and examples remain safe and consistent
The module SHALL keep its canonical identity, manifests, metadata, version, documentation, declared file inventory, and recursive character count consistent. Its examples SHALL use fictional data and placeholder configuration and SHALL remain readable without installing software or connecting to a database.

#### Scenario: Validate MongoDB module assets
- **WHEN** Augx validates the MongoDB module
- **THEN** validation accepts matching manifests, metadata, version, present declared assets, and exact recursive character count
- **AND** invalid metadata, missing assets, or unsafe file paths are rejected

#### Scenario: Inspect a MongoDB example
- **WHEN** a consumer reads or browses a module example
- **THEN** the example states relevant prerequisites and side effects and uses fictional data and placeholders
- **AND** ordinary module validation does not require a MongoDB server, Atlas account, credential, or installed driver
