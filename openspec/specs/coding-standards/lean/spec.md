# coding-standards/lean Specification

## Purpose

Provides independently discoverable Lean 4 coding guidance and complete examples for software and formal mathematics projects, with explicit boundaries between Lean language practices and Mathlib conventions.

## Requirements

### Requirement: Lean guidance is complete and baseline-aware

The module SHALL provide actionable guidance for Lean toolchain and Lake project baselines, imports and organization, declarations and propositions, proof construction, elaboration, typeclass instances, notation, recursion, reuse of library results, testing, diagnostics, builds, and soundness. It SHALL direct users to inspect the consuming project's pinned toolchain, dependencies, configuration, and CI before recommending version-sensitive syntax or commands.

#### Scenario: Apply Lean language guidance
- **WHEN** an agent recommends Lean syntax, a declaration, a tactic, or a tool command
- **THEN** it checks the consuming project's declared Lean and Lake baseline and verifies version-sensitive claims against current Lean documentation
- **AND** it distinguishes language and standard-library behavior from project-specific style recommendations

#### Scenario: Apply Mathlib-specific guidance
- **WHEN** an agent edits a project that depends on Mathlib
- **THEN** it checks the project's selected Mathlib revision and follows Mathlib-specific naming, documentation, import, and contribution guidance where applicable
- **AND** it does not present Mathlib conventions as universal Lean language requirements

### Requirement: Lean standards metadata is canonical and synchronized

The module SHALL use canonical ID `coding-standards/lean`, manifest name `lean-standards`, display name `Lean Coding Standards`, and language metadata `lean`. Its manifest, metadata sidecar, README, changelog, rule list, example list, tags, and recursive character counts SHALL agree with the actual module files.

#### Scenario: Discover and validate Lean standards
- **WHEN** Augx discovers module manifests and validates `coding-standards/lean`
- **THEN** the module is available through normal CLI list, search, show, and validate commands
- **AND** its declared file inventories and character count match the files in its module directory

#### Scenario: Search Lean spellings independently
- **WHEN** a user searches for `Lean`, `Lean 4`, `lean4`, `lean-4`, or a declared Lean-specific tag
- **THEN** the module is returned once under `coding-standards/lean`
- **AND** the Q# module remains a separate result

### Requirement: Lean examples are complete and reproducible

The module SHALL include a small, dependency-free Lake project with an explicitly pinned Lean toolchain and complete Lean source. Its guidance SHALL state that the example baseline is illustrative, that consuming projects must use their own supported baseline, and that no Mathlib dependency is needed to build the supplied example.

#### Scenario: Inspect and build Lean examples
- **GIVEN** the documented Lean toolchain is already installed
- **WHEN** a user follows the example's build instructions
- **THEN** Lake can build the complete example without resolving external package dependencies
- **AND** the example contains no `sorry`, `admit`, or other unfinished proof placeholder

#### Scenario: Browse without installing or executing Lean
- **WHEN** a user links or browses the Lean module through Augx
- **THEN** README, rule, and example files are served as static content
- **AND** Augx does not install Lean, Lake, Mathlib, or execute example code
