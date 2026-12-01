# CLI Version Specification

## Purpose

Let users identify the installed Augx CLI version from the command line and terminal manager.

## Requirements

### Installed CLI version discovery

The CLI SHALL provide an `augx version` command that prints the installed Augx package version. The existing `augx --version` and `augx -V` options SHALL continue to print the same version, and `augx --v` SHALL do so as an alias.

#### Scenario: Show version from the command line

- WHEN a user runs `augx version`
- THEN Augx prints the installed package version
- AND `augx --version`, `augx -V`, and `augx --v` report the same value

### Installed CLI version in the terminal manager

The terminal manager SHALL display the installed Augx package version when it opens, using the same version source as the CLI command.

#### Scenario: Open the terminal manager

- WHEN a user opens `augx gui`
- THEN the manager heading displays the installed Augx package version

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

### Help access

The CLI SHALL show its application help when invoked with `-h`, `--h`, or `--help`. The aliases SHALL work consistently on Linux and Windows.

#### Scenario: Show application help

- WHEN a user runs `augx -h`, `augx --h`, or `augx --help`
- THEN Augx prints the application help output
