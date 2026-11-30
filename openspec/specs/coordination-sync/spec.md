# coordination-sync Specification

## Purpose

Defines how complete Beads compatibility snapshots update the derived coordination task map without losing task context or changing native Beads state.

## Requirements

### Requirement: Validate complete Beads snapshots before synchronization
The synchronizer MUST validate the entire readable snapshot, including required task fields, task identifiers, and dependency references, before changing the coordination manifest.

#### Scenario: A snapshot contains a malformed record
- **GIVEN** the snapshot contains at least one valid record
- **WHEN** any record is malformed or lacks a required field
- **THEN** synchronization leaves the coordination manifest unchanged and reports `Beads snapshot is incomplete; coordination was not changed.`

#### Scenario: A snapshot is unavailable or has unresolved dependencies
- **GIVEN** the snapshot cannot be read or a dependency references an ID absent from the snapshot
- **WHEN** synchronization is requested
- **THEN** synchronization leaves the coordination manifest unchanged and reports `Beads snapshot is incomplete; coordination was not changed.`

### Requirement: Require explicit approval for an empty snapshot
A valid zero-record snapshot MUST NOT authorize task removal unless the caller explicitly opts in for that synchronization run.

#### Scenario: Empty snapshot without approval
- **GIVEN** the snapshot is readable and contains no task records
- **WHEN** synchronization is requested without empty-snapshot approval
- **THEN** synchronization leaves the coordination manifest unchanged and reports that the snapshot is empty and explicit approval is required

#### Scenario: Empty snapshot with explicit approval
- **GIVEN** the snapshot is readable and contains no task records
- **WHEN** the caller explicitly approves empty-snapshot pruning for this run
- **THEN** synchronization removes task entries while preserving unrelated manifest data

### Requirement: Preserve coordination context during synchronization
Successful synchronization MUST preserve existing task relationships and all unrelated coordination manifest blocks while applying validated task status, addition, and removal changes.

#### Scenario: A complete non-empty snapshot is synchronized
- **GIVEN** the manifest contains manual task relationships and custom top-level keys
- **WHEN** a complete non-empty snapshot is synchronized
- **THEN** task counts are deterministic, existing relationships and custom keys remain, and only tasks absent from the complete snapshot are removed

### Requirement: Persist a validated coordination plan atomically
The synchronizer MUST replace the manifest only after building a fully validated candidate, and a persistence failure MUST leave the previous manifest available.

#### Scenario: Manifest persistence fails
- **GIVEN** a complete snapshot produced a validated candidate manifest
- **WHEN** atomic persistence fails
- **THEN** the previous manifest remains intact and the command reports a safe persistence operation code without exposing snapshot content

### Requirement: Keep synchronization outside native Beads ownership
Reading and synchronizing the compatibility snapshot MUST NOT write or repair the compatibility export or native Beads database.

#### Scenario: A complete snapshot is synchronized
- **GIVEN** the compatibility export and native database exist
- **WHEN** synchronization updates the coordination manifest
- **THEN** both Beads-owned data sources remain unchanged
