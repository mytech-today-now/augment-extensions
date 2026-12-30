# coding-standards/data-protection Specification

## Purpose

Provides cross-language coding guidance for identifying, classifying, protecting, retaining, and disposing of data throughout the application lifecycle. It helps teams make project-specific control decisions without imposing a company taxonomy or claiming that installing the module enforces controls.

## Requirements

### Requirement: Classification guides data handling across its lifecycle

The module SHALL explain how project-owned classification and purpose decisions guide collection, access, storage, sharing, derived data, copies, testing, and retention. It SHALL label any example vocabulary as illustrative rather than a company policy.

#### Scenario: Apply the consuming project's classification approach

- **GIVEN** a project has a data classification policy or has not yet selected one
- **WHEN** a developer traces data from collection through derived, cached, exported, test, and diagnostic copies
- **THEN** the module directs the developer to use project-approved labels, purpose, minimization, and retention rules
- **AND** the module does not present an invented vocabulary as the company's classification scheme

### Requirement: At-rest encryption guidance covers storage copies and verification

The module SHALL address databases, files, objects, backups, replicas, caches, queues, temporary storage, and local development data. It SHALL require verification of the actual protection boundary and SHALL NOT infer encryption from a provider or framework name alone.

#### Scenario: Review storage protection boundaries

- **GIVEN** a system stores classified data across a primary store and one or more copies
- **WHEN** a developer selects or reviews at-rest protection
- **THEN** the module directs the developer to verify applicable configuration, covered copies, key ownership, access, and recovery evidence
- **AND** it distinguishes observed protection from an unverified provider capability

### Requirement: In-transit encryption guidance preserves transport and endpoint validation

The module SHALL cover client-to-service and service-to-service paths, transport policy, certificate and service-identity validation, downgrade risk, and sensitive data crossing intermediaries.

#### Scenario: Review a protected network path

- **GIVEN** sensitive data crosses a client, service, proxy, gateway, or other intermediary
- **WHEN** a developer configures or reviews that path
- **THEN** the module directs the developer to use current project-supported secure transport guidance and validate peer identity
- **AND** the module warns against insecure downgrade paths and assumes no protection beyond the verified termination boundary

### Requirement: Key guidance covers secure lifecycle and recovery

The module SHALL explain secure key generation and storage, separation from protected data, least privilege, rotation, backup and recovery, revocation, compromise response, and the tradeoffs of application-managed and platform-managed keys.

#### Scenario: Review key ownership and rotation

- **GIVEN** a design protects data with one or more cryptographic keys
- **WHEN** a developer reviews key use or a key compromise
- **THEN** the module requires scoped access, a rotation and recovery plan, and a revocation or incident response path
- **AND** it prohibits hard-coded key material and disclosure of key material in logs or diagnostics

### Requirement: Tokenization is distinguished from other transformations

The module SHALL distinguish tokenization from encryption, hashing, and redaction. It SHALL explain that a token mapping remains sensitive, requires separate controls and lifecycle management, and can permit correlation or re-identification.

#### Scenario: Assess a token-to-value mapping

- **GIVEN** a design replaces a sensitive value with a token backed by a mapping or lookup service
- **WHEN** a developer evaluates the token's protection claims
- **THEN** the module directs the developer to isolate and authorize the mapping store and define its retention and deletion
- **AND** it does not describe tokenization as encryption, irreversible anonymization, or a universal replacement for encryption

### Requirement: Deletion guidance accounts for retention and replicated copies

The module SHALL cover deletion workflows, copies, backups, replicas, retention windows, holds, provider limits, and cryptographic erasure conditions. It SHALL distinguish application-level deletion from verified media sanitization and SHALL NOT claim irreversible erasure without evidence.

#### Scenario: Review a deletion request across storage layers

- **GIVEN** data exists in active stores, derived copies, logs, or backups and a retention or legal hold may apply
- **WHEN** a developer designs or verifies deletion
- **THEN** the module directs the developer to honor the controlling retention and hold process, track each copy and expiry, and record provider limitations
- **AND** it limits cryptographic-erasure claims to designs where every usable copy and recovery path is covered by verified key destruction

### Requirement: Logging guidance protects all diagnostic sinks

The module SHALL address logs, traces, metrics, crash reports, exceptions, and debugging output. It SHALL require minimization and redaction before emission, safe structured fields, and appropriate access and retention controls.

#### Scenario: Review application diagnostics

- **GIVEN** an operation processes classified data or credentials
- **WHEN** a developer adds or reviews diagnostic events
- **THEN** the module directs the developer to emit only allowlisted operational fields and to sanitize exception and request data before every sink
- **AND** secrets, key material, and unnecessary sensitive values do not appear in the example output
