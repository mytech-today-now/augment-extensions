# cli-upgrade Specification

## Purpose

Defines how Augx selects a project's linked module version, resolves an upgrade target, and reports whether an upgrade was actually applied.

## Requirements

### Requirement: Upgrade comparisons use the project's linked version

The upgrade command MUST validate the project manifest and identify one canonical linked module record before comparing versions. It MUST resolve caller aliases unambiguously and MUST NOT use source module metadata as the project's current version.

#### Scenario: Upgrade a stale linked version by canonical name
- **GIVEN** the source module is version `2.0.0` and the project links its canonical module ID at `1.0.0`
- **WHEN** the user upgrades by canonical ID
- **THEN** Augx compares `1.0.0` with the resolvable `2.0.0` target and updates only that linked record

#### Scenario: Upgrade a stale linked version by short name
- **GIVEN** the source module is version `2.0.0` and the project links its canonical module ID at `1.0.0`
- **WHEN** the user upgrades by an unambiguous short name
- **THEN** Augx resolves the name to the same canonical linked record and compares from `1.0.0`

#### Scenario: Reject an ambiguous alias
- **GIVEN** more than one discovered module matches the supplied short name
- **WHEN** the user requests an upgrade by that name
- **THEN** Augx reports the ambiguity and changes no manifest record

#### Scenario: Require linking before upgrading
- **GIVEN** the manifest is missing, invalid, or has no record for the requested module
- **WHEN** the user requests an upgrade
- **THEN** Augx reports that the module must be linked first, identifies manifest errors when present, and does not claim an upgrade

#### Scenario: Preserve a linked version newer than the local target
- **GIVEN** the linked version is newer than the latest locally resolvable version
- **WHEN** the user requests an upgrade
- **THEN** Augx reports the version relationship and leaves the linked version unchanged

### Requirement: Upgrade targets are resolvable and compatibility-checked before mutation

Augx MUST resolve a locally available target and check that target's compatibility before changing the project manifest. Dry-run MUST have no file-system side effects, and force MUST NOT bypass target resolution or persistence failures.

#### Scenario: Reject an unavailable target
- **GIVEN** no local target version can be resolved for the module
- **WHEN** the user requests an upgrade
- **THEN** Augx reports that the target is unavailable and leaves the manifest unchanged

#### Scenario: Block an incompatible target without force
- **GIVEN** the target fails a compatibility check
- **WHEN** the user upgrades without force
- **THEN** Augx reports the compatibility result and leaves the manifest unchanged

#### Scenario: Permit a documented compatibility override
- **GIVEN** the target resolves locally but has compatibility errors
- **WHEN** the user upgrades with the documented force option
- **THEN** Augx may proceed past those compatibility errors while still requiring a successful verified manifest write

#### Scenario: Preview an upgrade without side effects
- **GIVEN** a linked module has a newer resolvable target
- **WHEN** the user requests a dry-run
- **THEN** Augx reports the current and target versions and leaves every project file unchanged

### Requirement: Upgrade success reflects verified manifest state

Augx MUST report success only after proving that the linked version already equals the target or rereading the manifest and verifying the persisted target. A denied or failed write MUST return a nonzero result and MUST NOT be reported as a successful upgrade.

#### Scenario: Confirm an equal-version no-op
- **GIVEN** the linked version equals the latest resolvable target
- **WHEN** the user requests an upgrade
- **THEN** Augx reports that the module is already current without rewriting the manifest

#### Scenario: Report a denied write
- **GIVEN** the linked version is older than the target and the manifest write is denied
- **WHEN** the user requests an upgrade
- **THEN** Augx returns a nonzero result with `Upgrade not applied; the linked version is unchanged.` and the readable current and target versions

#### Scenario: Verify successful persistence
- **GIVEN** the linked version is older than a compatible target
- **WHEN** the manifest update succeeds
- **THEN** Augx rereads the project manifest, confirms the canonical record selects the target, and only then reports success

### Requirement: Upgrade output preserves manifest data and describes actual outcomes

The upgrade command MUST preserve unrelated linked records and existing pin metadata. JSON and text output MUST describe the observed result, and a repeated applied upgrade MUST be a stable no-op.

#### Scenario: Preserve other records and pin metadata
- **GIVEN** the manifest contains unrelated modules and pin metadata
- **WHEN** one linked module is upgraded
- **THEN** only the requested module's version and its upgrade timestamp change, while unrelated records and pin metadata remain intact

#### Scenario: Describe dry-run and persistence in JSON
- **GIVEN** the user requests JSON output for a dry-run or applied upgrade
- **WHEN** Augx returns its result
- **THEN** the JSON identifies the current and target versions and accurately distinguishes a preview from a verified persisted update

#### Scenario: Keep a repeated upgrade byte-stable
- **GIVEN** the target version has already been persisted
- **WHEN** the user repeats the upgrade
- **THEN** Augx proves the no-op and leaves the manifest bytes unchanged
