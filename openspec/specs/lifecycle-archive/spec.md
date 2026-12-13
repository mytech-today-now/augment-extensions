# lifecycle-archive Specification

## Purpose

Lifecycle archives preserve prompts in a portable form while keeping archived content confined to the project that owns it.

## Requirements

### Requirement: Lifecycle archive sources stay inside the project
Lifecycle archive creation MUST reject a symbolic link at the `ai-prompts` root and MUST require the resolved source directory to be a strict descendant of the resolved project root before creating archive output.

#### Scenario: Archive an ordinary in-project prompt directory
- **GIVEN** the project contains a regular `ai-prompts` directory with prompt files
- **WHEN** lifecycle archive creation runs
- **THEN** it creates a ZIP containing those files under `ai-prompts/`
- **AND** it returns a checksum for the created archive

#### Scenario: Refuse an external root link before creating output
- **GIVEN** the project's `ai-prompts` root is a symbolic link to a directory outside the project that contains a sentinel file
- **WHEN** lifecycle archive creation runs
- **THEN** it refuses and identifies the project-visible `ai-prompts` path with safe remediation
- **AND** the diagnostic omits the resolved external target and exception stack
- **AND** it creates no ZIP containing the external sentinel

#### Scenario: Refuse a Windows junction root before creating output
- **GIVEN** the project's `ai-prompts` root is a Windows junction to a directory outside the project
- **WHEN** lifecycle archive creation runs
- **THEN** it refuses before creating the archive destination or ZIP file

#### Scenario: Preserve nested symbolic-link rejection
- **GIVEN** the project has a regular `ai-prompts` root containing a nested symbolic link
- **WHEN** lifecycle archive creation encounters that link
- **THEN** it refuses and creates no ZIP file

### Requirement: Lifecycle archive creation stays within restore-safe limits
Lifecycle archive creation MUST stream with bounded memory and MUST limit archives to 10,000 files, 64 MiB per file, 512 MiB total expanded data, 128 MiB compressed archive data, and a 1,000:1 maximum compression ratio so default lifecycle restore can accept every published archive.

#### Scenario: Archive a source at the file-size limit
- **GIVEN** an in-project prompt directory with a regular file no larger than 64 MiB and all source and archive totals within their limits
- **WHEN** lifecycle archive creation runs
- **THEN** it streams the source and ZIP output with bounded chunks
- **AND** it returns the SHA-256 checksum of the complete archive

#### Scenario: Refuse a source beyond a preflight limit
- **GIVEN** an in-project prompt directory that exceeds the file, total-byte, or entry-count limit
- **WHEN** lifecycle archive creation checks the source
- **THEN** it refuses before opening file contents
- **AND** it identifies the project-visible `ai-prompts` path with safe next steps
- **AND** it preserves any previously published archive

#### Scenario: Refuse compressed output beyond restore limits
- **GIVEN** a source whose compressed ZIP size or compression ratio exceeds the default restore limit
- **WHEN** lifecycle archive creation streams the ZIP records
- **THEN** it refuses to publish the output
- **AND** it leaves existing archives available for recovery

### Requirement: Lifecycle archive publication preserves the previous archive on failure
Lifecycle archive creation MUST write to temporary files beside the destination and MUST publish the completed ZIP atomically only after all records and the checksum are complete.

#### Scenario: Preserve an existing archive after a write failure
- **GIVEN** a valid archive already exists at the destination
- **WHEN** a ZIP record or central-directory write fails
- **THEN** the existing archive remains byte-identical
- **AND** temporary output is removed
- **AND** the lifecycle diagnostic identifies the source path and gives safe retry guidance without exposing an exception stack
