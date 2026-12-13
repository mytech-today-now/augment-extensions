# cross-platform/export-write-safety Specification

## Purpose

Defines how multi-target exports protect existing outputs during preflight and report recoverable partial progress when filesystem writes fail.

## Requirements

### Requirement: Export preflights all selected outputs before writing
Before committing an export, Augx MUST resolve and read every selected destination and assess its drift state. If any destination cannot be read or has unforced drift, Augx MUST leave every selected output unchanged and identify the affected path.

#### Scenario: Later drift prevents all target writes
- **WHEN** a multi-target export includes a writable destination followed by a hand-edited destination and `--force` is absent
- **THEN** the command refuses the drifted path and leaves every selected output byte-for-byte unchanged

#### Scenario: Preflight read failure prevents all target writes
- **WHEN** a selected destination cannot be read during preflight
- **THEN** the command reports that destination and leaves every selected output unchanged

#### Scenario: Force permits a complete preflighted export
- **WHEN** a multi-target export includes a hand-edited destination and `--force` is supplied
- **THEN** the command assesses all selected destinations before writing and then regenerates the selected outputs

#### Scenario: Dry run remains read-only
- **WHEN** a multi-target export is run with `--dry-run`
- **THEN** it reports projected outputs without creating, modifying, or deleting files

### Requirement: Export reports exact progress after a write failure
If a destination write fails after commit begins, Augx MUST stop later writes and report completed output paths, the failed path as possibly partial, and unprocessed paths with safe recovery steps. Diagnostics MUST identify paths without exposing raw exception stacks.

#### Scenario: Second target write fails
- **WHEN** the second destination write fails during a multi-target export
- **THEN** the command reports the completed first path, the possibly partial second path, and all unprocessed paths, then explains how to inspect and rerun safely

#### Scenario: First target write fails
- **WHEN** the first destination write fails before any output is completed
- **THEN** the command identifies the failed path, reports that no earlier output completed, and provides recovery steps
