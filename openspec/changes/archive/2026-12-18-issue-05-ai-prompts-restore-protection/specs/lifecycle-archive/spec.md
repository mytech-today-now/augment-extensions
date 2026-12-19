# Spec Delta

## ADDED Requirements

### Requirement: Lifecycle archive restoration reports and gates conflicts
Lifecycle archive restoration MUST identify all destination path conflicts before writing project files. Dry-run MUST report conflicts without changing project bytes. Replacing existing files requires interactive confirmation or an explicit `--force` choice in noninteractive use; declining confirmation MUST leave the project unchanged.

#### Scenario: Dry-run reports conflicting prompt paths
- **GIVEN** a retained archive contains a path already present in the project
- **WHEN** lifecycle repair runs with dry-run
- **THEN** it lists every conflicting project-relative path and writes no project files

#### Scenario: Noninteractive restore requires explicit force
- **GIVEN** a retained archive conflicts with existing prompt files and no interactive prompt is available
- **WHEN** lifecycle repair runs without `--force`
- **THEN** it skips restoration and preserves all existing project bytes

#### Scenario: Declined replacement confirmation writes nothing
- **GIVEN** a retained archive conflicts with existing prompt files
- **WHEN** the operator declines the replacement confirmation
- **THEN** lifecycle repair creates no lifecycle backup or archive and changes no project bytes

### Requirement: Lifecycle archive restoration preserves recoverable prompt content
Before replacing existing prompt files, lifecycle archive restoration MUST create and checksum a durable timestamped archive of the current `ai-prompts` tree. It MUST preserve destination files absent from the selected archive and MUST retain ZIP path, symlink, and resource-limit validation.

#### Scenario: Confirmed restore retains current bytes and unrelated files
- **GIVEN** the archive has a nested older prompt that conflicts with a newer destination edit and other destination files are absent from the archive
- **WHEN** the operator confirms replacement or supplies `--force`
- **THEN** the newer bytes remain recoverable from the verified pre-restore archive, the archived bytes are restored, and unrelated destination files remain byte-identical

#### Scenario: Failed extraction preserves the original tree or identifies recovery material
- **GIVEN** a restore has created and verified its pre-restore archive
- **WHEN** archive validation or commit fails
- **THEN** the original prompt tree remains intact or the error identifies the retained pre-restore archive for recovery

#### Scenario: Unsafe or oversized ZIP input is rejected
- **GIVEN** a retained archive contains a traversal path or exceeds configured restore limits
- **WHEN** lifecycle restoration validates the archive
- **THEN** it rejects the archive before project writes and preserves existing prompt bytes
