# Spec Delta

## ADDED Requirements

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
