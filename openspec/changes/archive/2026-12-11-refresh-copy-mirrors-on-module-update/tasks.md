# Tasks

## 1. Reconcile recorded copy mirrors

- [x] 1.1 Add copy-only refresh through the mirror transaction and persist updated target digests; verify CLI type checking and mirror regression tests.
- [x] 1.2 Refresh eligible modules after update persistence and include mirror failures in the aggregate result and exit code; verify the update command tests.

## 2. Verify and document behavior

- [x] 2.1 Add isolated tests for stale copies, hand edits, retries, no-op results, symlink records, generated targets, and force backups; verify the focused Vitest commands pass.
- [x] 2.2 Update the automatic-module-context requirement and validate the OpenSpec delta.

## Workflow follow-up

- Archive this change after the focused checks pass, then verify the archived specification.
