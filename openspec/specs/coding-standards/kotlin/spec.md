# coding-standards/kotlin Specification

## Purpose

Provides project-agnostic Kotlin language guidance with verified references, useful examples, and explicit boundaries for compiler versions and platform-specific behavior.

## Requirements

### Requirement: Kotlin guidance follows the consuming project's compatibility baseline

The module SHALL require engineers to inspect the configured Kotlin compiler, language and API versions, plugins, targets, and supported runtime before selecting syntax or dependencies. It SHALL NOT impose an unverified minimum version.

#### Scenario: Apply guidance to an existing Kotlin project
- **WHEN** an engineer uses the module in a project
- **THEN** the project's declared toolchain and support matrix determine which language and library features may be used
- **AND** the module's examples do not imply a new project baseline

### Requirement: Kotlin APIs make type and input contracts explicit

The module SHALL cover Kotlin nullability, validation at runtime boundaries, API visibility and stability, data modeling, collection mutability, error ownership, and Java platform-type interoperation.

#### Scenario: Review values crossing a Kotlin boundary
- **WHEN** external input, a Java API value, or a public collection enters Kotlin code
- **THEN** the guidance requires validation and an explicit nullability and mutability contract
- **AND** a non-null Kotlin type is not treated as proof that untrusted input was validated

### Requirement: Kotlin asynchronous work has an explicit lifecycle

The module SHALL distinguish Kotlin language coroutine primitives from optional coroutine libraries and describe structured concurrency, cancellation, exception propagation, Flow context, and resource ownership.

#### Scenario: Review concurrent work
- **WHEN** related asynchronous operations are started
- **THEN** the guidance requires a scope tied to the owning operation or platform lifecycle
- **AND** cancellation and failures remain observable by that owner

### Requirement: Kotlin examples and references remain verifiable

The module SHALL keep its metadata, version, declared file inventories, source references, and exact recursive character count synchronized. Examples SHALL be deterministic, safe, and clearly marked as common Kotlin, Kotlin/JVM, or library-specific when applicable.

#### Scenario: Validate and browse Kotlin assets
- **WHEN** Augx validates or displays the module
- **THEN** every declared asset exists and each README, rule, and example can be read as static content
- **AND** browsing does not compile or execute example files
