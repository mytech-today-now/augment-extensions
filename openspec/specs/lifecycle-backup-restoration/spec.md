# lifecycle-backup-restoration Specification

## Purpose

Defines safe selection and restoration of lifecycle backups belonging to a project, including validation of retained manifests and preservation of project files when a backup is rejected.

## Requirements

### Requirement: Lifecycle backup manifests are validated before restore
Lifecycle backup restore MUST validate the complete manifest schema and reject a malformed field before changing any project target. Errors MUST identify the relative manifest field and give safe guidance to inspect the backup directory and retain a verified backup for manual recovery into a new directory, without printing file contents or raw exception stacks.

#### Scenario: Manifest field is malformed
- **WHEN** restore selects a manifest with a missing or invalid required field
- **THEN** restore reports the offending relative field and leaves all project targets unchanged
- **AND** the diagnostic explains how to inspect the backup directory and recover a verified backup into a new directory

### Requirement: Lifecycle backup paths remain within their roots
Lifecycle backup restore MUST keep the backup directory and source files beneath the project's lifecycle backup root and restored targets beneath the project root. It MUST reject absolute or traversal file paths and symbolic links or junctions in backup roots, source paths, and destination paths.

#### Scenario: Manifest contains an absolute or traversal file path
- **WHEN** restore selects a manifest whose file path is absolute or escapes its project root after normalization
- **THEN** restore rejects the path before reading an external file or changing a project target

#### Scenario: A backup or destination path crosses a symbolic link
- **WHEN** restore encounters a symbolic link or junction in a backup root, source path, or destination path
- **THEN** restore rejects the backup before reading or writing through that link

### Requirement: Lifecycle backup entries are verified before writes
Lifecycle backup restore MUST validate every entry and verify each regular source file's declared size and checksum before the first destination write. A rejected backup MUST leave project targets unchanged and remain available for manual recovery.

#### Scenario: A later entry fails validation
- **GIVEN** an earlier backup entry is valid and a later entry has an unsafe path, size, or checksum
- **WHEN** restore validates the backup
- **THEN** restore rejects it before writing any target
- **AND** existing project files and the backup remain unchanged

#### Scenario: A valid lifecycle backup is restored
- **GIVEN** a valid backup whose source files pass path, size, and checksum validation
- **WHEN** lifecycle restore runs
- **THEN** the backup files are restored successfully while preserving the extensions-config transaction

### Requirement: Multi-file lifecycle restore is recoverable
Before changing any target, lifecycle backup restore MUST retain durable recovery material for every existing target and record which targets were absent. If commit fails, it MUST restore all targets to their pre-restore contents and modes, or retain recovery material and clearly report partial recovery.

#### Scenario: A target replacement fails and compensation succeeds
- **GIVEN** every target has been captured before restore begins
- **WHEN** a staged replacement fails after one or more targets were replaced
- **THEN** all targets match their exact pre-restore contents and modes, newly created targets are removed, and restore reports the commit failure

#### Scenario: Compensation cannot restore every target
- **GIVEN** a staged replacement fails and a compensation write also fails
- **WHEN** restore reports the failure
- **THEN** it identifies partial recovery, retains all recovery material, and reports its location for manual recovery

#### Scenario: A successful multi-file restore completes
- **GIVEN** every staged entry passes checksum and path validation and all recovery material is prepared
- **WHEN** all target replacements succeed
- **THEN** all backup contents and modes are restored, `.augment/extensions.json` keeps its transaction semantics, and temporary recovery material is removed

### Requirement: Lifecycle backup creation stays within the resolved project
Lifecycle backup creation MUST keep its backup root and every created backup file beneath the resolved selected project root. It MUST reject a symbolic link or junction, including a dangling link, in `.augment/lifecycle/backups` before writing backup contents or a manifest. Missing regular directories inside the project MUST remain creatable. A rejected operation MUST leave external targets unchanged and identify the unsafe project-visible path without exposing backup contents.

#### Scenario: Refuse an escaping output link
- **GIVEN** `.augment` or an ancestor of `.augment/lifecycle/backups` is a symbolic link or junction to a location outside the project
- **WHEN** lifecycle backup creation runs
- **THEN** it rejects the operation before copying files or writing a manifest
- **AND** the external target remains byte-for-byte unchanged
- **AND** the diagnostic identifies the unsafe project-visible path without printing backup contents

#### Scenario: Refuse a dangling output link
- **GIVEN** an existing component of `.augment/lifecycle/backups` is a dangling symbolic link or junction
- **WHEN** lifecycle backup creation runs
- **THEN** it rejects the operation without creating the external target or a backup manifest

#### Scenario: Create a backup in ordinary project directories
- **GIVEN** the project has no lifecycle output directories and no linked output components
- **WHEN** lifecycle backup creation runs
- **THEN** it creates the missing directories and backup within the resolved project root
- **AND** the backup manifest and checksums remain compatible with lifecycle restore

### Requirement: Core-rule repair backups include the exact managed rule paths
A lifecycle backup created before `reinstall-core-rules` MUST include each existing file at `.augment/rules/character-count-management.md` and `.augment/rules/no-em-dash.md`. This addition MUST NOT broaden backup candidates to arbitrary project files or other rule paths.

#### Scenario: Existing core rules are recorded in the backup manifest
- **GIVEN** one or both core rule files exist before repair
- **WHEN** repair creates its lifecycle backup
- **THEN** the manifest records each existing core rule path with its byte size and checksum
- **AND** backup restore validates the paths and contents before changing targets

#### Scenario: Core-rule rollback restores the backed-up bytes
- **GIVEN** a valid lifecycle backup contains edited core rule files
- **WHEN** lifecycle rollback restores that backup
- **THEN** each backed-up rule path contains its exact original bytes
