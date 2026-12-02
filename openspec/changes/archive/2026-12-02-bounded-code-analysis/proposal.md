# Proposal

## Why

Directory analysis currently walks generated and vendor trees before filtering glob matches, so routine scans can spend most of their time on irrelevant files and retain an unbounded input set. Bounded, predictable traversal keeps authored-code analysis responsive and makes skipped work visible to users.

## What Changes

- Prune known vendor, generated, and repository metadata directories while traversing.
- Bound the selected file count and aggregate file-size budget, and report partial results when work is skipped.
- Preserve direct file selection for deliberate analysis of paths under excluded directories, and fail clearly when an explicitly selected directory cannot be read.
- Keep results deterministic and valid for text, Markdown, and JSON output.

## Capabilities

### New Capabilities

- `code-analysis`: bounded source selection and explicit partial-result behavior for CLI code analysis.

### Modified Capabilities

None.

## Impact

The CLI code-analysis collector, result output, its focused Jest tests, and the code-analysis usage guide. No new dependencies or parser changes are required.
