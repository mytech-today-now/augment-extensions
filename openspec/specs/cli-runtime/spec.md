# cli-runtime Specification

## Purpose

Define how the Augx CLI launches external programs consistently on Linux and Windows.

## Requirements

### Requirement: Cross-platform external command execution

Augx MUST launch external commands with their executable and arguments represented separately. It MUST support executable files on Linux and Windows command wrappers, including `.cmd` launchers, without requiring the user to change Augx command configuration between operating systems.

#### Scenario: Initialize on Linux

- **WHEN** a user runs `augx init` on Linux with Beads, OpenSpec, and Augx installed
- **THEN** Augx can query those tools for help and write the generated command reference
- **AND** command arguments containing spaces remain intact

#### Scenario: Initialize on Windows

- **WHEN** a user runs `augx init` on Windows with Beads, OpenSpec, and Augx installed through Windows package managers
- **THEN** Augx can invoke their command wrappers and write the generated command reference
- **AND** command arguments containing spaces remain intact

#### Scenario: Execute a skill command

- **WHEN** Augx executes a skill CLI command on either operating system
- **THEN** Augx passes the executable and literal arguments to the process launcher
- **AND** it does not evaluate the command through a shell

### Requirement: Command help capture has a combined byte limit
Augx MUST retain no more than a configurable combined number of stdout and stderr bytes for each command-help probe. The default limit MUST be 262144 bytes. A probe that exceeds its limit MUST fail instead of returning a successful-looking prefix.

#### Scenario: Help output stays within the limit

- **WHEN** a command-help probe exits after writing no more than its configured combined byte limit
- **THEN** Augx returns the complete stdout, stderr, exit status, and signal metadata

#### Scenario: Help output exceeds the limit

- **WHEN** a command-help probe writes more than its configured combined stdout and stderr byte limit
- **THEN** Augx fails the probe, stops retaining output, and terminates the direct child with bounded escalation
- **AND** Augx reports that the output limit was exceeded

### Requirement: Incomplete command help does not replace generated help
Augx MUST preserve an existing generated command-help file when a command-help probe exceeds its output limit or times out. It MUST report the failed capture without presenting partial help as complete documentation.

#### Scenario: Output overflow during help generation

- **WHEN** initialization encounters a command-help probe that exceeds its output limit
- **THEN** Augx reports "Command help exceeded the output limit; existing help was retained."
- **AND** Augx leaves the existing command-help file unchanged

#### Scenario: Timeout during help generation

- **WHEN** initialization encounters a command-help probe that reaches its timeout
- **THEN** Augx reports a bounded timeout message stating that existing help was retained
- **AND** Augx leaves the existing command-help file unchanged
