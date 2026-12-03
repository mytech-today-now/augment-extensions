# Tasks

## 1. JSON output contract

- [x] 1.1 Add the typed JSON failure result and emit the existing success envelope for empty selections; route JSON progress and safe errors to stderr and set a nonzero exit status on failure. Verify the focused command tests cover empty, failure, and partial outcomes.
- [x] 1.2 Add full-process source CLI tests for a matching file, zero files, mocked parser failure, partial results, structured command failure, JSON/text finding parity, and readable text/Markdown. Verify the full stdout parses directly as one document for every JSON case.

## 2. Validation

- [x] 2.1 Run the focused Jest suite, lint twice, CLI TypeScript check, and strict OpenSpec validation for the change and the code-analysis spec; record actual outcomes before closure.

## Workflow follow-up

- Validate the completed change and archived spec before closing the Beads issue.
- Archive the completed change and validate the archived result.
