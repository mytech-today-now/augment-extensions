# Spec Delta

## ADDED Requirements

### Requirement: Distribution version parity
Distribution verification SHALL fail when root `VERSION`, `package.json`, or either root `package-lock.json` version field differ. It SHALL confirm that installed CLI version commands and the terminal manager header report the synchronized package version.

#### Scenario: Reject mismatched package version metadata
- **GIVEN** root `VERSION` differs from `package.json` or either root lockfile version field
- **WHEN** distribution verification runs
- **THEN** verification fails and identifies the version metadata drift

#### Scenario: Verify consistent installed version output
- **GIVEN** root `VERSION` and package version metadata are synchronized
- **WHEN** distribution verification runs the installed CLI version commands and opens the manager
- **THEN** all commands and the manager heading report the synchronized version
