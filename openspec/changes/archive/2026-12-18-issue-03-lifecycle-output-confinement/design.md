# Design

## Context

The restore path resolves the project root and uses `lstat` plus `realpath` to reject linked lifecycle roots and path components. Creation currently uses recursive `mkdir` for lifecycle directories, and ZIP creation also recursively creates its destination directory. See `proposal.md` for the motivation and the spec deltas for the required behavior.

## Goals / Non-Goals

**Goals:**

- Apply the restore path's no-link policy to lifecycle output roots before creation writes.
- Continue creating missing in-project directories and preserve backup and archive formats.
- Revalidate output paths close to copies, temporary-file creation, and atomic publication.

**Non-Goals:**

- Change backup selection, restore semantics, archive contents, retention, or checksum formats.
- Permit symlinked output components, including links whose targets are inside the project.
- Introduce a general filesystem abstraction or guarantee race-free directory operations on platforms without portable handle-relative APIs.

## Decisions

1. **Resolve and preflight all lifecycle roots before creating them.** Resolve the selected project root with `realpath`, require a directory, and inspect each existing component under it with `lstat`. Reject symbolic links, junctions, non-directories, and paths whose resolved components are not strict descendants of the project. Treat only `ENOENT` as a missing component; permission and unsupported-path errors fail closed. Preflight the `.augment`, lifecycle, backup, archive, and report roots before creating any of them. Create missing directories one component at a time, checking before and after each `mkdir` rather than using recursive creation.

2. **Revalidate and create backup outputs exclusively.** Create the unique backup directory with non-recursive `mkdir`, create copied files with `COPYFILE_EXCL`, and create JSON staging files with exclusive `wx` flags. Revalidate the backup path before each copy and immediately before publishing the manifest. Keep the manifest shape, backup ID, and checksum calculation unchanged.

3. **Keep ZIP output directory creation under lifecycle control.** Add an optional preparation callback, output-directory validator, and directory-creation behavior to the ZIP writer. Lifecycle archive creation preflights roots without creating them before source enumeration. After the source passes validation, the preparation callback safely creates missing lifecycle roots; recursive ZIP output-directory creation is disabled, and the validator runs before temporary ZIP files are opened and before the final rename. Existing ZIP callers retain their current directory-creation behavior by default. ZIP temporary files remain exclusively created and publication remains atomic.

4. **Return path-specific safe errors.** Report the project-visible unsafe path and remediation. Do not include resolved external targets, file contents, or raw filesystem exception details. Do not treat Windows `EPERM` or unsupported link permissions as permission to continue.

## Risks / Trade-offs

- [A path can change after its final validation and before the filesystem operation] → Revalidate directly before each write or rename and use exclusive creation to narrow the race. Node's portable filesystem APIs do not provide handle-relative directory operations on every supported platform.
- [Windows may deny creation of a junction or symlink in a test environment] → Skip only the fixture that cannot create its required link, retain ordinary path tests, and report the platform limitation explicitly. Runtime validation still fails closed when it encounters an unsafe or inaccessible output path.
- [A stale exclusive temporary file can prevent a later write] → Preserve it and fail safely rather than overwrite a file not created by the current operation.

## Migration Plan

No data migration is required. Existing lifecycle data and filenames remain unchanged. If a project output root contains a symlink or junction, replace that component with a regular in-project directory before retrying lifecycle creation.
