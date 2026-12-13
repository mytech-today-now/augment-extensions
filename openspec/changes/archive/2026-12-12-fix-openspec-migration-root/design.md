# Design

## Context

`migrateExistingData` collects OpenSpec records before entering the shared coordination-manifest transaction. The supplied root is not currently passed to `applyOpenSpecRecords`, and source existence checks resolve relative paths from the process working directory. See `proposal.md` for the motivation and the spec delta for required behavior.

## Goals / Non-Goals

**Goals:**

- Use the scanned root consistently when classifying source paths, checking existence, and locating archived counterparts.
- Treat unreadable roots, directories, and source files as incomplete scans before the manifest updater runs.
- Preserve existing source path strings, migration backups, Beads snapshot behavior, and the single manifest transaction.

**Non-Goals:**

- Change which OpenSpec directories are scanned or which archived layouts are supported.
- Change the CLI command contract or the behavior when no OpenSpec root exists.
- Change Beads snapshot validation, manifest persistence, or backup naming.

## Decisions

1. Pass `openspecDir` from migration into `applyOpenSpecRecords` inside the existing manifest updater. Keep collection and validation before that updater so an incomplete scan cannot replace the manifest.
2. Resolve existing manifest paths against the supplied root. Support absolute paths, legacy project-relative paths such as `openspec/specs/example.md`, and root-relative paths such as `specs/example.md`; accept a resolved path only when it remains inside the scanned root. Use this resolver for scanned-path classification and source existence checks. Build archive candidates from the resulting root-relative path.
3. Treat only `ENOENT` and `ENOTDIR` as absence during existence checks. Convert other source inspection and read failures into path-specific OpenSpec scan errors without including raw exception details. In migration, skip only a genuinely missing OpenSpec root; propagate unreadable or non-directory roots before starting the manifest update.
4. Extend the existing persistence regression fixture with a real existing source and a new record under an absolute temporary root. Add isolated fault injection for an unreadable source and assert exact manifest-byte preservation and zero updater calls. Retain the existing backup-byte and single-transaction assertions.

## Risks / Trade-offs

- [Legacy relative paths can have more than one interpretation] → Resolve candidates only when they fall inside the supplied root, prefer an already-contained project-relative path, and cover both supported relative forms with tests.
- [Some file-system failures can resemble a missing path] → Treat only `ENOENT` and `ENOTDIR` as absence; fail closed for other errors.

## Migration Plan

No manifest format migration is needed. Existing backups and atomic replacement remain in place; rollback is a code revert, with the pre-migration backup available under the existing backup naming convention if a manifest must be restored.
