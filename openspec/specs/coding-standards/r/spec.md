# coding-standards/r Specification

## Purpose

Define project-agnostic coding guidance for R scripts and packages, using base R as the foundation and clearly scoping ecosystem-specific practices to optional tools.

## Requirements

### Requirement: R guidance is accurate, project-agnostic, and source-backed

The R coding-standards module SHALL provide maintainable language guidance with base R as its foundation. It SHALL not impose an unsupported minimum R version or describe optional ecosystems as built into R.

#### Scenario: Version and ecosystem boundaries are explicit
- **WHEN** a user reads the module's compatibility and ecosystem guidance
- **THEN** the latest stable release checked is dated and identified as a snapshot
- **AND** consuming-project version declarations remain authoritative
- **AND** package-specific, Posit, tidyverse, data.table, Shiny, and Bioconductor practices are labeled as optional where mentioned

#### Scenario: Rules and examples are based on authoritative references
- **WHEN** a user reads R language claims or examples
- **THEN** the module provides direct R Core or primary project references with a check date
- **AND** examples are local and do not require network access, package installation, secrets, or destructive file operations

### Requirement: R module assets have synchronized metadata and inventories

The module SHALL declare the canonical identity, compatibility information, and complete file inventory in synchronized metadata. Its declared recursive character count SHALL match the repository calculation.

#### Scenario: Module inventories match shipped assets
- **GIVEN** the R module is included in a source or installed package
- **WHEN** the module validator checks its manifest and metadata
- **THEN** every declared file exists as a contained file and appears in the correct grouped inventory
- **AND** version, identity, and character counts agree

### Requirement: R guidance is discoverable and statically browsable

The CLI and terminal GUI SHALL discover `coding-standards/r` from its manifest, search its metadata, and expose its README, rules, and examples as static content without executing R code.

#### Scenario: Search and browse R once
- **WHEN** a user lists or searches for the R module using its canonical ID or R-specific metadata
- **THEN** the module appears exactly once with correct metadata
- **AND** the GUI can display each declared README, rule, and example asset

#### Scenario: Forged assets remain outside the GUI boundary
- **WHEN** a GUI request supplies a path that is not a declared contained asset
- **THEN** the request is rejected without exposing content outside the module or changing project configuration
