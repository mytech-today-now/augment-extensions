# Spec Delta

## ADDED Requirements

### Requirement: Configured export ignore patterns must be nonempty strings
When `export.ignore` is present in `.augment/coordination.json`, any command consuming the export settings MUST require an array of nonempty strings. Malformed values MUST produce a safe configuration error before module source resolution or project output changes.

#### Scenario: Preserve defaults when ignore patterns are absent or empty
- **WHEN** `export.ignore` is absent or is an empty array
- **THEN** export keeps the existing default exclusion patterns

#### Scenario: Apply a valid ignore array unchanged
- **WHEN** `export.ignore` is an array of nonempty glob strings
- **THEN** export applies those patterns with existing matching, output, and source-hash behavior

#### Scenario: Reject malformed ignore values before resolution or writes
- **WHEN** `export.ignore` is a string, number, object, mixed array, or contains an empty or whitespace-only pattern
- **THEN** the command reports a usage error naming `.augment/coordination.json` and `export.ignore`, gives a safe correction step without raw values or exception details, and leaves existing outputs unchanged
