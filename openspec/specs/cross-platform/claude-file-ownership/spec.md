---
id: cross-platform/claude-file-ownership
status: active
relatedTasks: [bd-fx4f]
relatedRules: [module-development.md, coordination-system.md, no-em-dash.md]
priority: high
labels: [augx, cli, cross-platform, claude-code, export, mirror, integrity]
---

# Claude File Ownership Specification

## Purpose

Allows Claude aggregate exports and per-module mirror includes to coexist in one `CLAUDE.md` while protecting user-authored content and preserving recoverable ownership boundaries.

## Requirements

### Requirement: Claude aggregate and include stubs have separate managed regions
Claude aggregate export and per-module mirroring SHALL store their content in distinct integrity-checked regions of the same project-root `CLAUDE.md`, and either operation order SHALL preserve both outputs.

#### Scenario: Export then mirror
- **WHEN** a project exports its linked modules and then mirrors a module for Claude Code
- **THEN** `CLAUDE.md` retains the aggregate export and contains an include stub for every mirrored module

#### Scenario: Mirror then export
- **WHEN** a project mirrors one or more modules for Claude Code and then exports its linked modules
- **THEN** `CLAUDE.md` retains every include stub and contains the aggregate export

### Requirement: Claude file mutations preserve user content and refuse drift
Export, mirror, and unlink SHALL validate recognized ownership regions before mutation, preserve all bytes outside the region being changed, and refuse malformed or edited mirror ownership with no `CLAUDE.md` byte changes. Export MAY replace only a drifted aggregate region when the user explicitly supplies `--force`.

#### Scenario: User content surrounds managed regions
- **WHEN** `CLAUDE.md` contains user-authored text before or after the managed regions
- **THEN** export, mirror, and unlink preserve those surrounding bytes exactly

#### Scenario: Managed include region was edited
- **WHEN** a mirror or export operation finds an edited, malformed, duplicated, or ambiguous include region
- **THEN** it reports the affected `CLAUDE.md` path and recovery steps, and leaves the file byte-for-byte unchanged

#### Scenario: Aggregate region drift is forced explicitly
- **WHEN** export finds an edited aggregate region and the user supplies `--force`
- **THEN** export replaces only the aggregate region after confirming the include region is valid, and preserves the include region and surrounding bytes

#### Scenario: Legacy ownership cannot be identified safely
- **WHEN** a command finds legacy Claude aggregate content whose ownership boundaries cannot be verified
- **THEN** it refuses the mutation without changing `CLAUDE.md` and explains how to back up and manually resolve the file before retrying

### Requirement: Claude include updates are scoped and idempotent
Claude mirror and unlink operations SHALL update the include region as one atomic file replacement, keep stubs for other modules unchanged, and produce no file changes when the requested include set is already present.

#### Scenario: Unlink one of multiple modules
- **WHEN** unlink removes one module while multiple Claude include stubs are present and unedited
- **THEN** only that module's stub is removed and the aggregate, other stubs, and surrounding bytes remain unchanged

#### Scenario: Repeat unchanged mirror and export operations
- **WHEN** the same mirror and export inputs are applied again without intervening edits
- **THEN** the managed regions remain byte-identical and both operations report success
