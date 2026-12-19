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

### Requirement: Lifecycle archive output stays within the resolved project
Lifecycle archive creation MUST keep its archive root and all temporary and published archive files beneath the resolved selected project root. It MUST reject a symbolic link or junction, including a dangling link, in `.augment/lifecycle/archives` before writing archive output. Missing regular directories inside the project MUST remain creatable. A rejected operation MUST leave external targets unchanged and identify the unsafe project-visible path without exposing source contents.

#### Scenario: Refuse an escaping archive output link
- **GIVEN** `.augment` or an ancestor of `.augment/lifecycle/archives` is a symbolic link or junction to a location outside the project
- **WHEN** lifecycle archive creation runs
- **THEN** it rejects the operation before creating an archive or temporary output
- **AND** the external target remains byte-for-byte unchanged
- **AND** the diagnostic identifies the unsafe project-visible path without printing source contents

#### Scenario: Refuse a dangling archive output link
- **GIVEN** an existing component of `.augment/lifecycle/archives` is a dangling symbolic link or junction
- **WHEN** lifecycle archive creation runs
- **THEN** it rejects the operation without creating an archive or external target

#### Scenario: Create an archive in ordinary project directories
- **GIVEN** the project has a regular `ai-prompts` source directory and no linked lifecycle output components
- **WHEN** lifecycle archive creation runs
- **THEN** it creates the missing archive directories and ZIP within the resolved project root
- **AND** the archive retains its existing filename and checksum behavior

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
