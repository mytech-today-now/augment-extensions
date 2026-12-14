# Tasks

## 1. Validate Backup Manifests and Paths

- [x] 1.1 Validate the selected backup schema and confine its directory and file paths, reporting safe field-specific errors; verify the lifecycle utility suite passes.
- [x] 1.2 Add disposable-project regressions for absolute and traversal paths, source and destination symlinks, invalid size/checksum, and no partial restore; verify them with the focused Vitest lifecycle command.

## 2. Integrate and Verify Restore Recovery

- [x] 2.1 Handle lifecycle backup validation errors through the public lifecycle command without raw stacks, and update coordination metadata for `bd-kigl`; verify the lifecycle command tests and coordination checks pass.
- [x] 2.2 Run the requested focused Vitest and Jest lifecycle commands, strict OpenSpec validation, and `git diff --check`; record exact outcomes and verify Beads `bd-kigl` remains linked and accurate.

## Workflow follow-up

- Archive the completed change after acceptance checks pass, then verify the archived specification and task status.
