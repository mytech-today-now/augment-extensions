# Spec Delta: MATLAB Coding Standards

## Purpose

Provide reusable, release-aware guidance for MATLAB source, tests, numerical code, and resource handling without setting a consumer's MATLAB or toolbox baseline.

## ADDED Requirements

### Requirement: MATLAB standards use canonical identity

The module SHALL be the canonical `coding-standards/matlab` module. Its metadata, declared inventory, and recursive character count SHALL agree.

#### Scenario: Search and inspect MATLAB standards

- **GIVEN** the MATLAB module manifest is available
- **WHEN** a user searches for `MATLAB`, `matlab-language`, `matlab-standards`, or `coding-standards/matlab`
- **THEN** the canonical MATLAB module appears exactly once with its own metadata and complete declared inventory
- **AND** the canonical result has synchronized metadata and complete declared files

### Requirement: MATLAB guidance leaves compatibility choices to the consumer

The module SHALL set no universal MATLAB release, toolbox, platform, or deployment baseline. Release-sensitive features and optional products SHALL remain conditional on the consuming project's declared support matrix.

#### Scenario: Apply release-aware and product-aware guidance

- **GIVEN** a consuming project declares its MATLAB release, toolboxes, and supported targets
- **WHEN** an agent applies the MATLAB module
- **THEN** those consumer declarations remain authoritative
- **AND** release-sensitive syntax and optional products are identified as conditional guidance

### Requirement: MATLAB and GNU Octave remain separate implementations

The module SHALL describe GNU Octave as a separate implementation and SHALL NOT imply that Octave support follows from MATLAB support.

#### Scenario: Search distinguishes MATLAB and Octave

- **GIVEN** the MATLAB module manifest is available
- **WHEN** a user searches for MATLAB aliases or an Octave-only term
- **THEN** MATLAB aliases return the canonical MATLAB module once
- **AND** the Octave-only search does not select the MATLAB module

### Requirement: MATLAB examples are complete and safe to browse

The module SHALL provide `.m` examples and clear local instructions for their intended behavior. Augx SHALL expose the declared README, rules, sources, and examples as static text and SHALL NOT execute MATLAB content during discovery, search, show, or GUI browsing.

#### Scenario: Browse all MATLAB assets

- **GIVEN** a user opens the MATLAB module in `augx gui`
- **WHEN** the user selects a declared README, rule, source document, example guide, or `.m` example
- **THEN** Augx displays the file contents as text
- **AND** browsing leaves project links and settings unchanged
