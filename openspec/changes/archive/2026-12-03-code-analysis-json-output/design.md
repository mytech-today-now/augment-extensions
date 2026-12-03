# Design

## Context

The command already sends its JSON-mode progress banner to stderr. Its no-files branch returns before building an `AnalysisResult`, and its catch path reports only to stderr. `AnalysisResult` is the established success shape; other CLI commands use JSON objects with an `error` field for failures.

## Goals / Non-Goals

**Goals:**

- Keep successful and partial analysis output in the existing `AnalysisResult` shape.
- Give empty JSON scans the same result envelope as other successful scans.
- Give JSON failures one safe, structured stdout document and a nonzero exit status.
- Verify the complete source CLI stdout and stderr streams in child processes.

**Non-Goals:**

- Change file collection, filtering, analyzer behavior, finding order, or severity rules.
- Add an output format, dependency, or analyzer refactor.
- Change the human text and Markdown report layouts.

## Decisions

- Define an `AnalysisFailureResult` with string `error` and `code` fields, matching the repository's existing JSON error-object convention. Do not include thrown messages or stack traces in this object.
- For an empty JSON selection, call the existing analysis/result path with the empty collection. This preserves the summary fields and the selected analysis-specific arrays without inventing a second success envelope.
- Keep progress on stderr for JSON, but emit it as plain text. Serialize a complete success or failure document before writing to stdout, then set `process.exitCode` on failure so output can flush.
- Convert command-level failures to a generic safe machine message and a bounded error code. Human formats retain the requested safe fallback on stderr; detailed parser exceptions remain suppressed.
- Exercise the TypeScript CLI entry point in child processes so tests parse the entire stdout stream and inspect stderr and exit status together.

## Risks / Trade-offs

- Consumers that previously treated every JSON object as a success result must check the nonzero status and the failure object's `error` and `code` fields. The explicit shape lets them distinguish failure without scraping stderr.
- Safe generic failures provide less detail in JSON. Stderr carries only a bounded summary code, avoiding accidental source excerpts or stacks.

## Migration Plan

No data migration is required. Empty scans become successful empty results; failed JSON scans become parseable error documents with exit status 1. A rollback can revert the result framing while retaining the independent analyzer and collection behavior.
