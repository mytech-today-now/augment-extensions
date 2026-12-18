# domain-rules/redis Specification

## Purpose

Provides version-aware project guidance for Redis Open Source data modeling, reliability, security, durability, topology, and testing. The module remains static to inspect and does not connect to Redis or configure a consuming project.

## Requirements

### Requirement: Redis guidance is version and product scoped

The module SHALL cite official Redis sources for Redis behavior and identify version-sensitive features or require consumers to verify them against the deployed server version. It SHALL NOT imply that Redis Open Source behavior applies unchanged to compatible products or managed services.

#### Scenario: Consumer applies version-sensitive guidance
- **WHEN** a consumer uses a feature whose availability or behavior depends on Redis version or topology
- **THEN** the guidance identifies the relevant version boundary or directs the consumer to verify the matching official documentation

#### Scenario: Consumer uses a compatible product
- **WHEN** guidance is applied to a Redis-compatible product or managed service
- **THEN** the module requires confirmation against that product's own command, topology, security, and persistence documentation

### Requirement: Redis module metadata and shipped files agree

The Redis module SHALL have one canonical `domain-rules/redis` identity and synchronized metadata that declares every shipped module file and the exact recursive character count.

#### Scenario: Validate canonical Redis module
- **WHEN** the module is discovered and validated from source or an installed package
- **THEN** its manifest, metadata, version file, file inventory, and recursive character count agree

#### Scenario: A declared module asset is unavailable
- **WHEN** a declared Redis module asset is missing from the source or package
- **THEN** validation or package verification fails with an identifiable missing-asset result

### Requirement: Redis examples remain safe static teaching material

The module SHALL use fictional keys and data, include no credentials or production endpoints, and identify examples that mutate Redis state with instructions to review and use only an approved disposable environment.

#### Scenario: Reader inspects a state-changing example
- **WHEN** a reader opens an example containing Redis writes or configuration changes
- **THEN** the example identifies the mutations and warns against running it against an unapproved or production instance
