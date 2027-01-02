# linked-module-list-transfer Specification

## Purpose

Lets users move the canonical Augx linked-module selection between projects with a small, versioned file that the local CLI can validate and apply safely.

## Requirements

### Requirement: Export the current linked-module list
The CLI MUST export every module recorded in the current project's canonical linked-module configuration and MUST omit catalog modules that are not linked. The file MUST contain canonical module identifiers and the exact linked version pins, in stable identifier order, without unrelated project or task data.

#### Scenario: Export contains only linked modules
- **GIVEN** the project has linked modules and other modules available in the catalog
- **WHEN** the user exports the linked-module list
- **THEN** the file contains every linked module and no unlinked catalog module, with canonical identifiers, exact versions, and stable ordering

### Requirement: Resolve and protect linked-list export destinations
The linked-list export MUST write `augx-linked-modules-YYYY-MM-DD-HH-MM-SS.json`, using the UTC time when export runs, to the current user's operating-system Downloads folder by default and accept a destination-folder option. It MUST create a missing destination folder when possible, report the actual file path and module count, and refuse to overwrite an existing file.

#### Scenario: Export uses the operating-system Downloads folder
- **GIVEN** the user does not supply a destination folder
- **WHEN** linked-list export succeeds
- **THEN** the output is written to the Downloads location resolved for the current operating system and the command reports its full path and module count

#### Scenario: Export uses a supplied destination folder
- **GIVEN** the user supplies a destination folder containing spaces or Unicode characters
- **WHEN** linked-list export succeeds
- **THEN** the output is written to that folder and the command reports its full path and module count

#### Scenario: Existing export file is preserved
- **GIVEN** the selected destination already contains the timestamped name for the current export time
- **WHEN** linked-list export runs
- **THEN** the command fails with a clear collision error and leaves the existing file unchanged

#### Scenario: Downloads resolution or writing fails
- **GIVEN** the Downloads folder cannot be resolved or the selected destination cannot be created or written
- **WHEN** linked-list export runs
- **THEN** it reports the failing destination and does not report success or leave a partial output file

### Requirement: Use a versioned linked-module file format
The exported JSON MUST use format identifier `augx-linked-modules`, schema version `1`, and a `modules` array of `{ "id", "version" }` records. Import MUST reject malformed records, unsupported schema versions, noncanonical or unknown module identifiers, invalid or locally incompatible versions, and duplicate identifiers. Import MUST ignore unknown object fields and MUST NOT execute file content or fetch remote resources.

#### Scenario: Import accepts a valid file and ignores unknown fields
- **GIVEN** a file has the supported format identifier and schema version and lists canonical modules with supported exact versions
- **WHEN** the file contains additional unknown JSON fields and is imported
- **THEN** the unknown fields have no effect and each listed module is resolved from the local catalog

#### Scenario: Import rejects malformed or unsupported files before linking
- **GIVEN** a file has invalid JSON, a wrong format identifier, an unsupported schema version, malformed records, duplicate IDs, invalid IDs, unknown modules, or incompatible versions
- **WHEN** the file is imported
- **THEN** the command reports the relevant validation error and linked-module state remains unchanged

#### Scenario: Import rejects a directory or unreadable file
- **GIVEN** the import path is a directory, missing, or unreadable
- **WHEN** the user imports that path
- **THEN** the command returns a clear file error and makes no linked-module changes

### Requirement: Import is additive and idempotent
Import MUST validate the complete file before linking, MUST preserve linked modules absent from the file, and MUST use the ordinary Augx link behavior for modules not already linked at the requested exact version. An empty list MUST be a safe no-op. An existing identifier pinned to a different version MUST be reported as a conflict before any module is linked.

#### Scenario: Import adds modules and preserves other links
- **GIVEN** the project already has linked modules and the valid file lists additional modules
- **WHEN** the user imports the file
- **THEN** every missing listed module is linked through the ordinary link operation and every pre-existing unlisted module remains linked

#### Scenario: Reimport does no duplicate link work
- **GIVEN** every module in the valid file is already linked at its requested version
- **WHEN** the user imports the same file again
- **THEN** the linked state is unchanged and the result reports zero newly linked modules and the correct already-linked count

#### Scenario: Empty list import is a no-op
- **GIVEN** a valid file has an empty `modules` array
- **WHEN** the user imports the file
- **THEN** the command reports a successful no-op and does not change linked state

### Requirement: Report and recover from link failures
If linking fails after import begins, the CLI MUST return a nonzero failure, attempt to remove only links created by that import, preserve links that existed before import, and report the resulting linked state if rollback is incomplete.

#### Scenario: Later link failure rolls back new links
- **GIVEN** the complete file validates and one listed module links before a later link fails
- **WHEN** import recovery runs
- **THEN** it attempts ordinary unlink for modules created by this import, keeps pre-existing links, returns failure, and reports any newly linked modules that remain

#### Scenario: Rollback cannot remove every new link
- **GIVEN** import linking fails and ordinary unlink cannot safely remove one of the new links
- **WHEN** import returns
- **THEN** it exits nonzero and identifies the failed module, successful rollback actions, and the modules that remain linked

### Requirement: Preserve the native rule export command
Adding linked-module list transfer MUST NOT change the existing `augx export --target <tool>` command, its target selection, or its documented output paths.

#### Scenario: Existing native rule export remains available
- **GIVEN** a user runs `augx export --target <tool>`
- **WHEN** the command resolves its target
- **THEN** it retains the existing native rule-export behavior and does not import or write a linked-module list
