# coding-standards/lua Specification

## Purpose

Defines project-agnostic standards for standard Lua projects, including explicit version boundaries, safe API guidance, and static examples that can be discovered through Augx without executing Lua.

## Requirements

### Requirement: Lua guidance is version-aware and source-backed

The Lua standards module SHALL distinguish standard Lua from LuaJIT and Luau, identify the checked standard Lua versions, and base version-sensitive claims on official references.

#### Scenario: Supported versions and dialect boundaries are explicit
- **WHEN** a developer reads the module compatibility guidance
- **THEN** standard Lua 5.4 and 5.5 are identified as the guidance scope, LuaJIT is described as a separate compatibility target, and Luau is not presented as standard Lua

#### Scenario: Version-sensitive language changes are documented
- **WHEN** a rule discusses environments, integers, bitwise operations, standard libraries, module loading, or resource closing
- **THEN** it labels relevant differences across Lua versions and does not imply cross-version compatibility without evidence

### Requirement: Lua module assets remain synchronized and statically browseable

The Lua module SHALL expose a canonical identity, synchronized metadata and complete contained file inventories, with a recursive character count that matches the repository calculation.

#### Scenario: Validated module inventory
- **GIVEN** the Lua module is discovered from its manifest
- **WHEN** the module validator checks its declared assets
- **THEN** each inventory path resolves to an existing file within the module and metadata, version, and character counts agree

#### Scenario: GUI browsing does not execute Lua
- **WHEN** a user inspects or browses Lua module guidance in the CLI or terminal GUI
- **THEN** the README, rules, and examples are exposed as static content without running Lua code or installing a runtime

### Requirement: Lua source files receive project-agnostic validation

The project-agnostic validator SHALL inspect Lua source files for the same hardcoded environment paths and unapproved URLs it reports in other supported text sources.

#### Scenario: Lua source contains a machine-specific path
- **WHEN** a module validation scans a Lua file containing a hardcoded absolute user or machine path
- **THEN** it reports the source file and path as a project-agnostic warning

#### Scenario: Official Lua references and lookalike hosts
- **WHEN** a module validation scans official Lua documentation URLs and a lookalike host in Lua or Markdown files
- **THEN** it allows the exact official Lua, LuaJIT, and Luau hosts and warns for the lookalike host
