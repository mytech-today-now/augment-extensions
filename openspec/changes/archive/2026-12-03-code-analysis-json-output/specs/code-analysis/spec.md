# Spec Delta

## MODIFIED Requirements

### Requirement: Analysis output preserves user choices and format

Partial-result diagnostics MUST be represented in each output format without changing the selected analysis type, severity, or current working directory. JSON output on standard output MUST remain valid JSON, with progress text sent separately.

#### Scenario: A partial result is written as JSON

- **WHEN** a JSON analysis skips inputs or reaches a configured limit
- **THEN** standard output contains valid JSON with a partial indicator and warning details
- **AND** the user-selected analysis options are preserved

#### Scenario: A successful JSON analysis emits one document

- **WHEN** a JSON analysis completes with eligible files
- **THEN** standard output contains exactly one complete JSON document using the existing `AnalysisResult` schema
- **AND** progress is written to standard error

#### Scenario: A successful JSON analysis selects no files

- **WHEN** a JSON analysis completes without finding eligible files and without skipped inputs
- **THEN** standard output contains exactly one `AnalysisResult` JSON document with zero summary counts and an empty `issues` array
- **AND** no human-readable no-files message is written to standard output
- **AND** progress is written to standard error if emitted

#### Scenario: A JSON analysis cannot complete

- **WHEN** a JSON analysis fails before producing a result
- **THEN** standard output contains exactly one JSON error object with string `error` and `code` fields
- **AND** the command exits unsuccessfully and writes only a safe error summary to standard error
- **AND** the output contains no ANSI decoration, stack trace, or raw source excerpt

#### Scenario: Progress is reported during JSON analysis

- **WHEN** a JSON analysis emits progress information
- **THEN** progress is written to standard error
- **AND** standard output contains only its single JSON document

#### Scenario: A partial result is written as text or Markdown

- **WHEN** a text or Markdown analysis skips inputs or reaches a configured limit
- **THEN** the report includes readable partial-result diagnostics

#### Scenario: An analysis failure is reported in a human format

- **WHEN** a text or Markdown analysis cannot complete
- **THEN** standard error contains `Analysis could not complete; see stderr for a safe error summary.`
- **AND** no stack trace or raw source excerpt is printed
