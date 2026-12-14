# Design

## Context

See proposal.md for the motivation and lifecycle-backup-restoration spec for the required behavior. Backup manifests currently store an absolute backup directory path and project-relative file paths. The restore loop reads, verifies, and writes one entry at a time inside the existing extensions-config transaction.

## Goals / Non-Goals

**Goals:**
- Make the selected backup directory, backup sources, and restore targets resolve within their expected roots.
- Reject malformed manifests, symlinks, and invalid file metadata before the first target write.
- Keep existing valid backups restorable and preserve the extensions-config transaction.

**Non-Goals:**
- Change the lifecycle artifact schema or the set of files included in a backup.
- Provide a new recovery UI or alter archive restore behavior.

## Decisions

1. **Normalize new backup paths while retaining exact legacy paths.** Persist the backup directory as its relative ID in newly written manifests. Accept an older absolute `path` only when it has no traversal segments and resolves exactly to the containing backup directory beneath the verified backup root. Normalize the returned object to that verified directory. Reject absolute or traversal values in every `file.path`. This preserves current backups without allowing their path fields to select another source directory.

2. **Validate filesystem components with `lstat` and canonical paths.** Resolve the project root, then reject symlinks or junctions in `.augment/lifecycle/backups`, the selected backup directory, source ancestors and files, and destination ancestors and files. Check both lexical normalization and real paths so separator differences, drive-qualified paths, and traversal cannot escape their intended roots.

3. **Stage verified source bytes before entering the existing transaction.** Validate the full manifest, reject duplicate or conflicting paths, read each regular source file, and verify its size and SHA-256 checksum into memory first. Only after all entries pass, enter `withExtensionsConfigTransaction` and apply the staged bytes. Keep its special config replacement behavior unchanged. Recheck destination path components immediately before writes.

4. **Use a safe, field-specific restore error.** A `LifecycleBackupError` names the relative field such as `files[1].path`, directs the operator to inspect `.augment/lifecycle/backups`, and says to retain a verified backup for manual recovery into a new directory. It includes no file contents, resolved external targets, or raw exception stack. The lifecycle command prints this diagnostic and exits unsuccessfully.

5. **Exercise the public selection and restore functions in disposable fixtures.** Tests create backups under temporary project roots, add traversal and symlink cases with an external sentinel, select through `getLatestLifecycleBackup`, then call `restoreLifecycleBackup`. They compare target and sentinel bytes after rejection. Platform-limited link creation is skipped only when the OS denies creating the fixture link.

## Risks / Trade-offs

- **A local actor can race filesystem changes between validation and writes** → Stage verified source bytes and recheck destination components immediately before each write; keep this operation scoped to the current local threat model.
- **Legacy manifests contain absolute backup paths** → Accept only an exact canonical match to the manifest's containing directory; all other absolute or traversing manifest paths fail closed.

## Migration Plan

Newly created manifests store a relative backup ID. Existing manifests remain readable only when their stored absolute path exactly identifies their own verified backup directory. Rejected backups remain on disk for inspection and manual recovery into a new directory.
