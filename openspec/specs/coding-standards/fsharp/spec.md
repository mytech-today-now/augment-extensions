# F# Coding Standards Specification

## Purpose

Provides project-agnostic F# language and .NET interoperation guidance as an independently discoverable Augx module with reproducible examples.

## Requirements

### Requirement: F# guidance is complete and baseline-aware

The module SHALL provide actionable guidance for project baselines, functional design and types, state, validation and errors, collection evaluation, async and task interoperation, .NET APIs, security, testing, and tooling. It SHALL distinguish the SDK, target framework, language version, runtime, and packages.

#### Scenario: Consumer selects a language feature
- **WHEN** an agent recommends F# syntax or a .NET API
- **THEN** it checks the consuming project's declared SDK, language version, target framework, runtime, packages, and platform requirements
- **AND** it does not present preview or release-specific support as universal

### Requirement: F# module search is independent

The module SHALL use canonical ID `coding-standards/fsharp`, manifest name `fsharp-standards`, and language metadata `fsharp`. Its tags SHALL support `F#`, `fsharp`, `F sharp`, and `f-sharp` searches without conflating C#, Q#, or Fortran.

#### Scenario: Search uses F# spellings
- **WHEN** a user searches for `F#`, `fsharp`, `F sharp`, or `f-sharp`
- **THEN** the F# module is returned exactly once under its canonical ID
- **AND** C#, Q#, and Fortran remain distinct modules

### Requirement: F# examples are reproducible and static to browse

The module SHALL include a dependency-free example project for domain modeling, `Result` validation, collection use, and cancellation-aware task interoperation where supported by the declared baseline. The GUI SHALL expose module content as static assets and SHALL NOT execute the examples or install an SDK.

#### Scenario: Browse examples without running them
- **WHEN** a user browses F# guidance in the terminal GUI
- **THEN** the README, rules, and examples are displayed as files
- **AND** browsing does not run code, install an SDK, or contact a provider

### Requirement: Linked F# guidance follows F# project and source files

Automatic context refresh SHALL associate `.fs`, `.fsi`, `.fsx`, and `.fsproj` files with the linked F# module.

#### Scenario: Refresh guidance for F# files
- **GIVEN** the F# module is linked to the project
- **WHEN** a prompt references an F# source, signature, script, or project file
- **THEN** the automatic context refresh selects F# guidance
