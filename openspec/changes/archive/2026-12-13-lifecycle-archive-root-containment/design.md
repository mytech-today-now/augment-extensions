# Design

## Context

See `proposal.md` for the motivation. `createAiPromptsArchive` knows the project root and fixed `ai-prompts` child, while the reusable ZIP utility accepts arbitrary source directories. The ZIP utility already rejects links encountered below its source root and writes the archive only after it has collected entries.

## Goals / Non-Goals

**Goals:**

- Verify the lifecycle source is a real directory inside the resolved project root before creating archive output.
- Reject root symlinks and junctions with a safe, actionable message.
- Keep archive entry naming, nested-link checks, checksums, and restore format unchanged.

**Non-Goals:**

- Add an opt-in mode for external archive roots.
- Change generic ZIP callers, ZIP format, or archive restoration behavior.

## Decisions

- Enforce the project boundary in `createAiPromptsArchive`, which has the trusted project root. A generic archiver cannot determine which parent directory is authorized for every caller.
- Use `lstat` on `ai-prompts` first so a root symlink or Windows junction is visible instead of followed. Require a directory, resolve both the project root and source, and accept only a strict descendant source path. Pass the validated resolved source to the existing ZIP utility with the explicit `ai-prompts` archive folder name.
- Complete root validation before any archive directory or ZIP file is created. Remove the lifecycle function's early directory-creation call; the ZIP utility creates its destination parent only after its source scan succeeds. Its existing nested-link rejection, path normalization, and destination path remain unchanged.
- Report the project-visible `ai-prompts` path and tell the user to replace the link with an in-project directory. Do not include the resolved external target or raw filesystem exception details.
- Translate archive source and scan failures into a lifecycle archive error, and have the lifecycle command print its safe message and set a failure exit code instead of allowing Node to print an exception stack. The self-remove command already formats thrown error messages without printing stacks.

## Risks / Trade-offs

- A project that intentionally used a linked `ai-prompts` root will now need to copy the intended prompts into a regular in-project directory before archiving. This is the fail-closed behavior required for lifecycle data.
- Passing the canonical source path prevents a later change to the root link from redirecting the archiver, but the archive is not a filesystem snapshot if files are concurrently changed during scanning.

## Migration Plan

No archive migration is needed. Existing ZIP contents and checksums remain compatible; a linked root must be materialized inside the project before a new lifecycle archive is created.
