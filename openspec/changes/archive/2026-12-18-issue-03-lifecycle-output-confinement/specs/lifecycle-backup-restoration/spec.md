# Spec Delta

## ADDED Requirements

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
