# Spec Delta

## ADDED Requirements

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
