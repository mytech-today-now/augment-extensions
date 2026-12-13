# cross-platform/export-configuration Specification

## Purpose

Defines how Augx validates configured export and mirror target lists so a partial or misspelled list cannot silently leave a rules surface stale.

## Requirements

### Requirement: Configured export targets must be a unique list of supported tools
When configured export targets are consumed, the system MUST require an array containing only unique names from `claude-code`, `cursor`, `windsurf`, and `copilot`. Validation errors MUST identify `.augment/coordination.json` and `export.targets`, give a safe correction step, and MUST NOT include raw malformed values or exception details.

#### Scenario: Reject a malformed target list
- **WHEN** a command consumes `export.targets` and the value is not an array or contains an unsupported or non-string value
- **THEN** it reports a usage error naming `export.targets` before changing project files

#### Scenario: Reject duplicate targets
- **WHEN** a command consumes `export.targets` and the array contains the same supported tool more than once
- **THEN** it reports a usage error naming `export.targets` before changing project files

### Requirement: Configured export rejects an invalid list before writing outputs
When `augx export` selects tools from configuration, it MUST validate the entire list before resolving output destinations or writing files, and an empty configured list MUST remain a usage error.

#### Scenario: Reject a mixed valid and invalid list without writes
- **WHEN** `augx export` runs without `--target` and `export.targets` contains both a supported tool and an unsupported tool
- **THEN** it reports a usage error naming `export.targets` and creates no output directories or files and leaves existing outputs unchanged

#### Scenario: Reject an empty configured list
- **WHEN** `augx export` runs without `--target` and `export.targets` is empty
- **THEN** it reports a usage error naming `export.targets` and does not write outputs

#### Scenario: Use an explicit target ahead of configured targets
- **WHEN** `augx export` receives an explicit valid `--target` while `export.targets` is missing or invalid
- **THEN** it selects the explicit target and preserves the existing explicit-target behavior

### Requirement: Mirror defaults use the same target-list validation
When `augx link` uses `export.targets` for configured mirror defaults, it MUST reject malformed, duplicate, or unsupported entries before changing linked-module configuration or mirror outputs.

#### Scenario: Reject duplicate mirror defaults before mutation
- **WHEN** `augx link` uses `export.targets` as mirror defaults and the list contains a duplicate tool
- **THEN** it reports a usage error naming `export.targets` and leaves linked-module configuration and mirror outputs unchanged
