# Proposal

## Why

Lifecycle backup and archive creation currently relies on recursive directory creation and can follow a symlink or junction in a project-controlled output path. This can place project configuration or prompt archives outside the selected project's resolved root.

## What Changes

- Validate the resolved project root and every existing lifecycle output path component before creating lifecycle storage.
- Reject symbolic links and junctions in lifecycle output roots, including dangling links, while safely creating missing regular directories inside the project.
- Revalidate output paths immediately before copy, archive publication, and lifecycle metadata writes; use exclusive creation where applicable.
- Add disposable path-safety regressions for normal paths, escaping links, dangling links, retargeting, and platform-specific junctions.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `lifecycle-backup-restoration`: Add project-root confinement requirements for lifecycle backup output creation.
- `lifecycle-archive`: Add project-root confinement requirements for lifecycle archive output creation.

## Impact

- `cli/src/utils/lifecycle.ts` lifecycle output preflight and backup/archive creation.
- `cli/src/utils/zip-archive.ts` archive output validation hooks needed for immediate pre-publication checks.
- Lifecycle utility and command Vitest coverage.
- Existing lifecycle backup and archive specifications.
