# code-analysis Specification

## Purpose

Defines predictable source selection and visible partial results for bounded CLI code analysis.

## Requirements

### Requirement: Directory analysis prunes irrelevant trees

Directory and wildcard analysis MUST skip known vendor, generated, and repository metadata directories before reading their contents. The walker MUST NOT follow directory symlinks and MUST return paths in deterministic order.

#### Scenario: A broad directory includes vendor and generated trees

- **WHEN** a user analyzes an authored project directory that also contains `node_modules`, `.git`, `dist`, `coverage`, or other configured excluded directories
- **THEN** the command does not descend into those excluded directories
- **AND** matching authored source files remain eligible for analysis

#### Scenario: A traversal encounters a directory symlink

- **WHEN** the selected tree contains a symlink to a directory
- **THEN** the walker does not descend through that symlink
- **AND** any skipped symlink input is reported as partial work

#### Scenario: A wildcard matches both authored and generated files

- **WHEN** a wildcard pattern matches authored files and files under an excluded directory
- **THEN** the matcher is applied during traversal
- **AND** only eligible authored files are retained

### Requirement: Explicit file selections can inspect excluded paths

An explicitly named file supplied through `--file` or a literal file path supplied through `--pattern` MUST remain inspectable even when it is under a directory that broad traversal excludes. An explicitly selected directory root MAY be traversed as a deliberate override of that root's excluded name; excluded descendants remain pruned.

#### Scenario: A user explicitly selects a vendor file

- **WHEN** `--file` names a file under `node_modules` or another excluded directory
- **THEN** that file is eligible for analysis subject to the same file-count and byte limits

### Requirement: Analysis input is bounded

Directory and wildcard analysis MUST retain no more than 1,000 distinct files and no more than 10 MiB of aggregate stat-reported file sizes. Explicit files are subject to the same limits. When another selected input would exceed either limit, the command MUST stop collecting inputs, analyze the retained inputs, and expose `Analysis stopped at the configured limit; results are partial.` in its result diagnostics.

#### Scenario: The file-count limit is reached

- **WHEN** traversal finds more than 1,000 eligible files
- **THEN** at most 1,000 files are analyzed
- **AND** output marks the result partial with the configured-limit message

#### Scenario: One file exceeds the remaining byte budget

- **WHEN** the next eligible file would exceed the remaining 10 MiB budget
- **THEN** traversal stops without retaining that file
- **AND** output marks the result partial with the configured-limit message

### Requirement: Skipped inputs and unreadable roots are clear

If an incidental subtree or selected file cannot be read, the command MUST skip that input, continue where possible, and report partial results without claiming complete security coverage. If an explicitly selected root directory cannot be read, the command MUST fail with a clear error.

#### Scenario: An incidental subtree cannot be read

- **WHEN** traversal cannot read a nested directory
- **THEN** the command continues with readable siblings
- **AND** reports that results are partial and skipped inputs may contain findings

#### Scenario: The explicitly requested root cannot be read

- **WHEN** the requested `--dir` root is missing, is not a directory, or cannot be read
- **THEN** the command reports a clear error and exits unsuccessfully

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
