# Tasks

## 1. Bounded selection and result reporting

- [x] 1.1 Add deterministic traversal exclusions, direct-path overrides, and the 1,000-file / 10 MiB limits; verify the focused code-analysis Jest fixtures pass.
- [x] 1.2 Report skipped inputs and analyzer failures as partial across text, Markdown, and JSON, and reject unreadable explicit roots; verify output and failure fixtures pass.

## 2. Compatibility and user guidance

- [x] 2.1 Document exclusions, bounds, explicit path behavior, Ctrl+C, and `--file` narrowing; verify the guide matches the command behavior.
- [x] 2.2 Verify normal return and explicit-root errors at 80 and 120 columns, then send Ctrl+C during an asynchronous walk at both widths and confirm no report is emitted; these are automated ConPTY checks, not manual accessibility review.

## 3. Integration validation

- [x] 3.1 Run the focused Jest suite, lint twice, CLI TypeScript check, strict OpenSpec validation, and `git diff --check`; verify their results and report exact outcomes.

## Workflow follow-up

- Verify the archived record is complete and the main capability spec passes strict validation after archival.
