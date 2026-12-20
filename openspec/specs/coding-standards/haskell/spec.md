# coding-standards/haskell Specification

## Purpose

Provides project-agnostic Haskell standards with clear language and compiler boundaries, authoritative references, inspectable examples, and support through the Augx module system.

## Requirements

### Requirement: Haskell guidance respects the consumer's declared baseline

The module SHALL distinguish the Haskell 2010 language report from GHC-specific editions and extensions. It SHALL treat the consuming project's declared compiler, language settings, package constraints, targets, and CI matrix as authoritative.

#### Scenario: Apply guidance to a pinned Haskell project
- **GIVEN** a project declares supported compiler versions and package configuration
- **WHEN** an engineer selects syntax, extensions, libraries, or compiler options
- **THEN** the project baseline determines compatibility and GHC-specific features are not presented as universal Haskell syntax

#### Scenario: Review a version-sensitive compiler claim
- **WHEN** a rule depends on a GHC or Cabal feature or option
- **THEN** the rule labels the relevant boundary and points to documentation for the applicable tool version

### Requirement: Haskell guidance is general and source-backed

The module SHALL provide actionable guidance for general Haskell projects without requiring a particular framework, effect library, package manager, or test library. Version-sensitive claims SHALL identify an authoritative source.

#### Scenario: Use guidance in a project with existing ecosystem choices
- **GIVEN** a project has selected its compiler, build tool, effects, libraries, and test stack
- **WHEN** an engineer applies the module
- **THEN** those project choices remain authoritative and unrelated framework-specific rules remain out of scope

### Requirement: Haskell assets and inventories remain synchronized

The module SHALL use the canonical identity `coding-standards/haskell`, synchronized metadata, a complete contained file inventory, and the repository's canonical recursive character count.

#### Scenario: Validate the Haskell module
- **GIVEN** the module is present in a source tree or installed package
- **WHEN** the module validator checks its manifests, assets, and contents
- **THEN** each declared asset exists, metadata agrees, and the declared character count matches the canonical calculation

#### Scenario: Reject an unavailable or unsafe module asset
- **WHEN** a caller requests a missing, undeclared, malformed, or unsafe asset
- **THEN** the request reports a clear failure and leaves project configuration unchanged

### Requirement: Haskell uses the canonical CLI and GUI lifecycle

The CLI and terminal GUI SHALL discover and manage Haskell through the module manifest and existing module flows. GUI browsing SHALL display static text and SHALL NOT compile or execute examples.

#### Scenario: Search, inspect, and validate Haskell standards
- **WHEN** a user lists, searches, shows, or validates Haskell by canonical ID or Haskell-specific metadata
- **THEN** the module appears exactly once as `coding-standards/haskell` with its actual metadata and declared assets

#### Scenario: Browse, link, and unlink Haskell standards
- **GIVEN** a disposable project contains unrelated module links and custom configuration
- **WHEN** a user browses the Haskell module and links or unlinks it through the normal GUI workflow
- **THEN** the module's assets remain static and only the Haskell link changes
