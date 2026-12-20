# Spec Delta

## ADDED Requirements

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
