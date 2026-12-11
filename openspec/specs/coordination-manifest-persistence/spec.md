# coordination-manifest-persistence Specification

## Purpose

Defines reliable persistence for the shared coordination manifest when multiple Augx commands update it concurrently or a save fails.

## Requirements

### Requirement: Serialize coordination manifest updates
Coordination manifest writers MUST serialize their read-modify-write operations across Augx processes on filesystems that provide atomic exclusive file creation, and apply each update to the latest readable manifest.

#### Scenario: Independent writers update the manifest concurrently
- **GIVEN** two Augx processes update disjoint coordination data from the same project on a filesystem with atomic exclusive file creation
- **WHEN** both updates complete
- **THEN** the resulting manifest contains both updates

#### Scenario: A writer cannot acquire the manifest lock
- **GIVEN** another process holds the coordination manifest lock beyond the bounded wait
- **WHEN** a writer reaches its lock timeout
- **THEN** it reports a persistence failure and does not write the manifest

### Requirement: Preserve unowned coordination data
Each coordination manifest writer MUST preserve keys and values outside the data it updates, including unknown extension blocks.

#### Scenario: A known writer updates a manifest with extension data
- **GIVEN** the manifest contains unrelated core sections and an unknown extension block
- **WHEN** Beads, OpenSpec, mirror, skill-registration, or file-tracking data is updated
- **THEN** all unrelated sections and the extension block retain their prior values

### Requirement: Replace coordination manifests atomically
Coordination manifest writers MUST prepare a complete valid JSON replacement before making it visible, and a failed save MUST leave the prior manifest intact and parseable.

#### Scenario: Writing or replacing the candidate fails
- **GIVEN** the coordination manifest contains valid JSON
- **WHEN** writing the temporary replacement or atomically replacing the target fails
- **THEN** the prior manifest bytes remain unchanged and parse as valid JSON
