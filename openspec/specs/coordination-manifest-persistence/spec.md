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

### Requirement: Scope OpenSpec cleanup to the scanned root
OpenSpec reconciliation MUST resolve source and archive paths within the supplied source root and MUST remove coordination metadata only after a complete scan confirms that neither source nor archive file exists in that root.

#### Scenario: Preserve an existing source under a non-default root
- **GIVEN** a manifest entry uses a project-relative OpenSpec path and its source file exists under an absolute non-default root
- **WHEN** migration scans that root and discovers a new spec
- **THEN** it preserves the existing entry, adds the new spec, and reports accurate reconciliation counts

#### Scenario: Resolve an archived counterpart under the supplied root
- **GIVEN** a manifest entry points to a missing change spec and its archived counterpart exists under the supplied root
- **WHEN** migration reconciles the complete tree
- **THEN** it updates the entry to the archived path and archived status instead of removing it

### Requirement: Recover locks from confirmed dead owners
Coordination manifest writers MUST reclaim a lock only after validating its owner record and token and confirming through supported process-liveness checks that the same-host owner process is absent. Recovery MUST be exclusive across competing writers.

#### Scenario: Recover a confirmed dead owner
- **GIVEN** a coordination lock has a valid owner record and the same-host owner process is confirmed absent
- **WHEN** a writer attempts to update the coordination manifest
- **THEN** it safely reclaims that lock, acquires the exclusive lock, and applies its update to the latest manifest

#### Scenario: Concurrent writers attempt recovery
- **GIVEN** two writers observe the same confirmed dead lock owner
- **WHEN** both writers attempt to reclaim the lock
- **THEN** no more than one writer reclaims it and enters the manifest update at a time, and the other writer retries normal exclusive acquisition

### Requirement: Preserve ambiguous coordination locks
Coordination manifest writers MUST leave locks untouched when owner data or process liveness is ambiguous, recovery cannot be safely serialized, or the lock belongs to another host. They MUST report the affected lock path and safe recovery steps, and MUST NOT infer staleness from age.

#### Scenario: Live or unverifiable owner
- **GIVEN** a lock owner process is alive, its PID may have been reused, or the operating system cannot confirm that it is absent
- **WHEN** a writer reaches its bounded lock wait
- **THEN** it leaves the lock and manifest unchanged and reports the lock path with safe next steps

#### Scenario: Invalid or foreign owner record
- **GIVEN** a lock owner record is missing, invalid, or identifies a different host
- **WHEN** a writer reaches its bounded lock wait
- **THEN** it leaves the lock and manifest unchanged and explains how to verify the owner before manual recovery

#### Scenario: Keep the manifest intact when an OpenSpec scan is incomplete
- **GIVEN** a source directory or file in the supplied OpenSpec tree cannot be read
- **WHEN** migration is requested
- **THEN** it reports the affected OpenSpec path and leaves the prior coordination manifest bytes unchanged
