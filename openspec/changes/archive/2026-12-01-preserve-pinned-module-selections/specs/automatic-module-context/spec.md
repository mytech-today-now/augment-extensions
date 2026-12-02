# Spec Delta

## ADDED Requirements

### Requirement: Routine module updates preserve explicit pins
Routine bulk and targeted module updates SHALL preserve records with an explicit `pinnedAt` marker and report skipped pins separately from unchanged and failed modules. A pin SHALL change only through an explicit version-selection operation.

#### Scenario: Bulk update skips pinned module selections
- **GIVEN** a project has pinned and unpinned modules at older versions while newer local sources are available
- **WHEN** the user runs a routine bulk update
- **THEN** pinned records retain their version, pin marker, custom properties, and position, eligible unpinned records update, and each skipped pin is explained and counted separately

#### Scenario: Targeted update by alias still respects a pin
- **GIVEN** a canonical module record is pinned and the module has an unambiguous short-name alias
- **WHEN** the user targets that module through the alias for a routine update
- **THEN** Augx resolves the canonical record, leaves it pinned at its selected version, and reports the skipped pin

#### Scenario: Explicit version selection changes a pin
- **GIVEN** a user deliberately selects an available module version
- **WHEN** the user runs `augx pin <module> <version>` or loads an available version with `augx use <module> --version <version> --pin`
- **THEN** Augx records the selected version and refreshes its pin marker

### Requirement: Routine update persistence is failure-safe
Routine module updates SHALL validate all manifest records before writing, avoid rewriting a manifest when no module changes, and report an update only after the updated manifest has been persisted successfully.

#### Scenario: Malformed record prevents the update write
- **GIVEN** the project manifest contains a malformed module record and another module has an available update
- **WHEN** the user runs a routine update
- **THEN** Augx reports the malformed record and leaves the manifest bytes unchanged

#### Scenario: Failed persistence preserves the prior manifest
- **GIVEN** an unpinned module has an available update and persisting the updated manifest fails
- **WHEN** the user runs a routine update
- **THEN** Augx reports the persistence failure, retains the prior manifest for recovery, and does not report any module update as applied

#### Scenario: No-op update leaves manifest bytes unchanged
- **GIVEN** every eligible module is already current or skipped because it is pinned
- **WHEN** the user runs a routine update
- **THEN** Augx reports the outcomes without rewriting the manifest

#### Scenario: Unavailable source version is not reported as an update
- **GIVEN** an unpinned module has no valid local source version
- **WHEN** the user runs a routine update
- **THEN** Augx reports the source error, leaves that linked record unchanged, and does not report it as updated
