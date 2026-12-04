# coding-standards/rust Specification

## Purpose

The Rust coding-standards capability gives Rust projects independently linkable, project-agnostic guidance and examples that respect each project's configured language and toolchain baseline.

## Requirements

### Requirement: Canonical and self-contained Rust standards module

The Rust standards module SHALL use the canonical ID `coding-standards/rust`, manifest name `rust-standards`, display name `Rust Coding Standards`, and the repository's coding-standards module conventions.

#### Scenario: Discover and validate the Rust module
- **WHEN** Augx discovers module manifests and validates `coding-standards/rust`
- **THEN** the module SHALL expose synchronized identity, version, tags, file inventories, metadata, documentation, and exact recursive character counts
- **AND** it SHALL be available through the normal CLI list, search, show, and validate commands

### Requirement: Rust guidance follows the consuming project's baseline

The module SHALL direct agents to treat a consuming project's configured Rust edition, compiler toolchain, target, MSRV, workspace, and dependency policy as authoritative.

#### Scenario: Choose a version-sensitive Rust feature
- **GIVEN** an edit depends on an edition-specific syntax, compiler feature, target, or dependency version
- **WHEN** an agent applies the guidance
- **THEN** the agent SHALL verify the feature against the consuming project's declared baseline and primary documentation
- **AND** the module SHALL NOT prescribe a universal edition, compiler, target, async runtime, or third-party dependency

### Requirement: Rust examples are complete and bounded

The module SHALL provide a small, runnable Cargo example with explicit edition, MSRV, platform, and dependency assumptions that match its guidance.

#### Scenario: Run the included example
- **GIVEN** a compatible Rust toolchain and Cargo are already available
- **WHEN** a user runs the documented test command for the example
- **THEN** Cargo SHALL build and run its tests without downloading a toolchain or resolving third-party dependencies
- **AND** viewing or linking the module SHALL treat example files as static content

### Requirement: Generic CLI and GUI paths expose Rust guidance

The module SHALL use the existing generic manifest-driven CLI and GUI discovery, browsing, linking, and unlinking behavior without a Rust-specific registry or menu entry.

#### Scenario: Browse and manage Rust guidance
- **GIVEN** Augx discovers `coding-standards/rust`
- **WHEN** a user searches for or browses the module in `augx gui`
- **THEN** the manager SHALL show its canonical identity and useful metadata and offer its README, rules, and examples as static files
- **AND** linking, unlinking, cancellation, and repeated operations SHALL preserve unrelated project configuration and linked modules
