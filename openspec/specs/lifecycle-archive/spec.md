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
