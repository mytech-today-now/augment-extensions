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

### Requirement: Export rejects unreadable or malformed coordination configuration
When `.augment/coordination.json` is present, `augx export` MUST reject unreadable, invalid JSON, or structurally invalid coordination configuration before resolving modules or changing any destination. The usage diagnostic MUST identify the file, give a correction step, and omit file contents and low-level exception details.

#### Scenario: Reject malformed JSON before resolving or writing
- **WHEN** `augx export` runs with an explicit target and the present coordination file contains invalid JSON
- **THEN** it returns a usage error with a safe repair instruction, does not resolve modules, and leaves every destination unchanged

#### Scenario: Reject unreadable coordination configuration
- **WHEN** `augx export` runs with an explicit target and the present coordination file cannot be read
- **THEN** it returns a usage error with a safe access or repair instruction before module resolution or destination changes

#### Scenario: Reject structurally invalid export configuration
- **WHEN** the coordination file is valid JSON but its root or present `export` block is not a JSON object
- **THEN** it returns a usage error before module resolution or destination changes and does not include raw values in the diagnostic

#### Scenario: Preserve defaults when the optional file or export block is absent
- **WHEN** the coordination file is absent or a valid coordination object omits the `export` block
- **THEN** explicit target export continues with the existing default exclusions
