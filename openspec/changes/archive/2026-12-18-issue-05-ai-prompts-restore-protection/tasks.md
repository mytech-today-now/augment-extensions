# Tasks

## 1. ZIP Restore Planning

- [x] 1.1 Add validation-only ZIP extraction planning that returns every replaceable and blocking destination conflict without changing destination bytes; verify malicious paths, destination links, limits, nested entries, and no-write behavior in ZIP unit tests.
- [x] 1.2 Add a pre-commit validation hook for the planned conflict set and destination fingerprint; verify concurrent edits or new conflicts abort before destination writes.

## 2. Lifecycle Restore Recovery

- [x] 2.1 Make ai-prompts archive restore refuse conflicts unless explicitly forced, create and checksum a timestamped pre-restore archive before replacement, and retain its path in failures; verify exact restored and recoverable file bytes plus untouched unrelated files.
- [x] 2.2 Exercise malformed, oversized, traversal, staging, and commit failures through focused utility tests; verify original bytes remain intact or a retained recovery archive is identified.

## 3. Lifecycle Repair Experience

- [x] 3.1 Report conflicts in repair dry-run and require interactive confirmation or noninteractive `--force`; verify a declined prompt and noninteractive default leave project files and lifecycle outputs byte-identical.
- [x] 3.2 Record a successful pre-restore archive in lifecycle metadata and keep the general lifecycle backup candidate list unchanged; verify repair success and artifact contents.

## 4. Integration Verification

- [x] 4.1 Run the focused lifecycle and ZIP suites, OpenSpec validation, targeted lint/type checks, and `git diff --check`; record exact results and platform limits.
- [x] 4.2 Update `.augment/coordination.json` with this change, Beads task, and affected files; verify JSON validity and the issue-to-spec-to-file links.

## Workflow follow-up

- Archive the completed OpenSpec change after implementation verification.
- Close and sync the Beads task after all tracked work is complete.
