# coding-standards/scala Specification

## Purpose

Provides project-agnostic Scala language guidance with clear Scala 2.13 and Scala 3 boundaries, source-backed recommendations, and inspectable examples for users of the Augx module system.

## Requirements

### Requirement: Scala compatibility guidance is version-aware

The module SHALL distinguish Scala 2.13 guidance from Scala 3 language features and SHALL treat the consuming project's declared compiler, build, runtime, and supported versions as authoritative.

#### Scenario: Apply guidance to a pinned Scala project
- **GIVEN** a project declares a supported Scala version and build configuration
- **WHEN** an engineer selects language syntax, libraries, or compiler options
- **THEN** the project baseline determines compatibility and Scala 3-only syntax is not presented as valid Scala 2.13 syntax

#### Scenario: Review a Scala 3-only feature
- **WHEN** an engineer reads guidance or examples for enums, givens, opaque types, or indentation syntax
- **THEN** Scala 3-only constructs are labeled and Scala 2.13 alternatives or boundaries are stated where applicable

### Requirement: Scala guidance remains general and source-backed

The module SHALL cover reusable Scala and project practices without requiring a particular framework, library, build tool, execution model, or platform. Version-sensitive and tool-specific claims SHALL point to authoritative documentation.

#### Scenario: Use guidance in a project with existing ecosystem choices
- **GIVEN** a project already selects its framework, libraries, build tool, and test stack
- **WHEN** an engineer applies the module
- **THEN** those project choices remain authoritative and framework-specific practices remain outside the module's scope

#### Scenario: Review a language or tooling claim
- **WHEN** a reader follows a rule or example that relies on a versioned language or tool behavior
- **THEN** the module identifies the relevant version boundary and provides a direct authoritative source

### Requirement: Scala assets have synchronized metadata and safe inventories

The module SHALL use the canonical identity `coding-standards/scala`, synchronized metadata, a complete contained file inventory, and the repository's canonical recursive character count.

#### Scenario: Validate Scala module assets
- **GIVEN** the Scala module is present in the source tree or installed package
- **WHEN** the module validator checks its manifests, inventories, and contents
- **THEN** every declared asset exists once, metadata agrees, and the declared character count matches the canonical calculation

#### Scenario: Reject unavailable or invalid Scala assets
- **WHEN** a user requests a missing, undeclared, malformed, or unsafe Scala module asset
- **THEN** the request fails with a useful error and leaves project configuration unchanged

### Requirement: Scala uses canonical CLI and GUI discovery

The CLI and terminal GUI SHALL discover and manage the Scala module through its manifest and existing module flows. Browsing examples SHALL display static text without compiling or executing them.

#### Scenario: Search and inspect Scala standards
- **WHEN** a user lists, searches, shows, or validates Scala by its canonical ID or Scala-specific metadata
- **THEN** the module appears once as `coding-standards/scala` with its actual metadata and declared assets

#### Scenario: Browse, link, and unlink Scala standards
- **GIVEN** a disposable project has unrelated module links and custom configuration
- **WHEN** a user browses Scala assets and links or unlinks the module through the normal GUI flow
- **THEN** the assets remain static and only the Scala link changes
