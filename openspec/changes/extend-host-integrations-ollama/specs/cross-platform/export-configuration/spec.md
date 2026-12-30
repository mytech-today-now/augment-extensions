# Spec Delta

## MODIFIED Requirements

### Requirement: Configured export targets must be a unique list of supported tools
When configured export targets are consumed, the system MUST require an array containing only unique names from `claude-code`, `cursor`, `windsurf`, `copilot`, `agents-md`, `agents-skills`, and `claude-skills`. Validation errors MUST identify `.augment/coordination.json` and `export.targets`, give a safe correction step, and MUST NOT include raw malformed values or exception details.

#### Scenario: Reject a malformed target list
- **WHEN** a command consumes `export.targets` and the value is not an array or contains an unsupported or non-string value
- **THEN** it reports a usage error naming `export.targets` before changing project files

#### Scenario: Reject duplicate targets
- **WHEN** a command consumes `export.targets` and the array contains the same supported tool more than once
- **THEN** it reports a usage error naming `export.targets` before changing project files

### Requirement: Mirror defaults use the same target-list validation
When `augx link` uses `export.targets` for configured mirror defaults, it MUST reject malformed, duplicate, or unsupported entries before changing linked-module configuration or mirror outputs. It MUST select only entries that have a per-module mirror adapter.

#### Scenario: Reject duplicate mirror defaults before mutation
- **WHEN** `augx link` uses `export.targets` as configured mirror defaults and the list contains a duplicate export target
- **THEN** it reports a usage error naming `export.targets` and leaves linked-module configuration and mirror outputs unchanged

#### Scenario: Ignore export-only targets for per-module mirrors
- **WHEN** configured `export.targets` includes one or more valid targets without a mirror adapter
- **THEN** `augx link` does not treat those targets as mirror destinations and does not create files for them

## ADDED Requirements

### Requirement: Export-only targets remain separate from mirror adapters
The system SHALL allow static export targets that do not implement per-module mirroring without expanding the mirror target set or changing existing mirror behavior.

#### Scenario: Reject an export-only target as an explicit mirror
- **WHEN** a user supplies `agents-md`, `agents-skills`, or `claude-skills` to `augx link --mirror`
- **THEN** Augx reports the valid mirror targets and changes no project files

#### Scenario: Export-only targets can be selected explicitly
- **WHEN** a user selects `agents-md`, `agents-skills`, or `claude-skills` with `augx export --target`
- **THEN** Augx resolves and previews the selected export adapter independently of mirror support

#### Scenario: Show complete planned output before writing
- **WHEN** a user runs `augx export --target <target> --preview-content`
- **THEN** Augx prints the complete resulting output, escapes terminal control characters, and performs no writes
