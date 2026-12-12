# Spec Delta

## ADDED Requirements

### Requirement: Explicit link versions identify the local module source

An explicit `augx link --version` value SHALL satisfy the repository's `semver.valid` policy and match the resolved local module version. The command SHALL NOT fetch another version. It SHALL persist only the resolved local source version and SHALL reject invalid or unavailable versions before linked configuration or mirror targets change.

#### Scenario: Link with the matching local version

- **GIVEN** a module is locally bundled at version `1.0.0`
- **WHEN** the user runs `augx link <module> --version 1.0.0`
- **THEN** the linked configuration records `1.0.0` and any generated mirror uses the locally resolved rules

#### Scenario: Reject a malformed link version before writes

- **GIVEN** a module is locally bundled at version `1.0.0` and the project has linked configuration and a mirror target
- **WHEN** the user supplies a malformed value to `--version`
- **THEN** the command fails before changing the linked configuration or mirror target

#### Scenario: Reject a valid version that has no local source

- **GIVEN** a module is locally bundled at version `1.0.0` and the project has linked configuration and a mirror target
- **WHEN** the user runs `augx link <module> --version 2.0.0`
- **THEN** the command reports that only the locally bundled version can be linked and leaves the linked configuration and mirror target unchanged

#### Scenario: Reject inconsistent local version metadata before mirroring

- **GIVEN** the module metadata and resolved local rules report different versions
- **WHEN** the user requests a mirror
- **THEN** the command fails before changing linked configuration, mirror targets, or mirror ownership records

#### Scenario: Default link uses the local module version

- **GIVEN** a module is locally bundled at version `1.0.0`
- **WHEN** the user links it without a `--version` value
- **THEN** the linked configuration records `1.0.0`
