# Beads Init Readiness Specification

## Purpose

Defines how Augx checks whether a project's Beads integration is ready on its native embedded Dolt store and communicates that result without changing Beads data.

## Requirements

### Requirement: Explicit Beads init reports native store readiness without writing Beads files
When a user runs `augx init beads`, Augx MUST verify that the target project has a readable native embedded Dolt store and MUST NOT create or overwrite Beads data, metadata, or compatibility exports.

#### Scenario: Native embedded Dolt store is ready
- **WHEN** the Beads CLI confirms the target project's embedded Dolt backend and opens its native store successfully
- **THEN** Augx reports Beads as ready
- **AND** the native store identity, issue data, and existing compatibility export remain unchanged

#### Scenario: Beads CLI is unavailable
- **WHEN** the target project has no available Beads CLI
- **THEN** Augx reports that readiness could not be checked and gives a safe next step
- **AND** Augx creates no Beads files

#### Scenario: Native store is absent or cannot be verified
- **WHEN** the Beads CLI is available but the target has no readable embedded Dolt store, uses another backend, or the bounded check fails
- **THEN** Augx reports that Beads is not ready or could not be verified, identifies the relevant project path, and gives safe next steps
- **AND** Augx creates or overwrites no Beads files

### Requirement: General and OpenSpec initialization remain independent of Beads setup
Plain Augx initialization and OpenSpec-only initialization MUST retain their distinct behavior and MUST NOT create Beads data or compatibility exports.

#### Scenario: Plain Augx init detects Beads artifacts
- **WHEN** plain `augx init` runs in a project with local Beads artifacts
- **THEN** Augx reports Beads readiness separately from successful Augx setup
- **AND** an unready Beads store does not make Augx report that Beads is ready

#### Scenario: OpenSpec-only init runs
- **WHEN** a user runs `augx init openspec`
- **THEN** Augx performs only OpenSpec initialization or readiness reporting
- **AND** it does not probe, create, or modify Beads files
