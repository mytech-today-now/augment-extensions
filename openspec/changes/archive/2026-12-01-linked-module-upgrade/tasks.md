# Tasks

## 1. Resolve project selection and target

- [x] 1.1 Resolve and validate the project manifest, canonical module ID, and unique linked record; verify canonical, short, ambiguous, missing, malformed, unlinked, duplicate-record, and invalid-version cases in the focused Vitest suite.
- [x] 1.2 Compare the linked version with a locally resolvable target and check compatibility before mutation; verify stale, equal, ahead-of-source, unavailable-target, incompatible, and documented force cases in the focused Vitest suite.

## 2. Preserve command modes and persistence

- [x] 2.1 Preserve text, JSON, and dry-run behavior while retaining unrelated records and pin metadata; verify all project files stay unchanged for dry-run and outputs describe the actual result.
- [x] 2.2 Verify successful writes by rereading the manifest and restore the prior selection after a failed or mismatched write; test denied and partial writes, current/target error context, and a byte-stable repeated no-op.

## 3. Validate and hand off

- [x] 3.1 Update the coordination manifest for the Beads issue, OpenSpec change, source, and regression tests; verify the focused change passes strict OpenSpec validation.
- [x] 3.2 Run the requested focused Vitest command, lint, and CLI TypeScript check; record exact outcomes and recheck the working tree before closing the Beads issue.

## Workflow follow-up

- Archive the validated OpenSpec change after implementation and verification are complete, then verify the archived capability.
- Close the matching Beads issue only after its acceptance checks pass; retain it open if any required work remains blocked.
