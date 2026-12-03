# Proposal

## Why

JSON consumers need every `--format json` invocation to return one parseable document. The current command already sends its progress banner to stderr, but a zero-file scan prints prose and failures return without a JSON document, so callers still need special cases.

## What Changes

- Return the normal empty `AnalysisResult` envelope when JSON analysis selects no files.
- Return a structured JSON error and a nonzero exit status when JSON analysis cannot complete.
- Keep progress and safe diagnostics on stderr, and keep stacks or parser source excerpts out of stdout.
- Preserve the successful result schema, file selection, severity filtering, finding order, and text and Markdown presentation.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `code-analysis`: define complete JSON stdout behavior for empty and failed analysis outcomes.

## Impact

The code-analysis result types and command, its focused Jest tests, the `code-analysis` OpenSpec capability, and coordination tracking. No dependency, analyzer, directory-filter, or file-filter changes are needed.
