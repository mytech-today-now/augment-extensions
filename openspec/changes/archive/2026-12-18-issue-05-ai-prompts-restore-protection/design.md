# Design

## Context

The ZIP extractor validates and stages every entry before commit and rolls back failed commits. Lifecycle prompt restoration currently invokes it with force enabled, while lifecycle backups intentionally cover only selected configuration files.

## Goals / Non-Goals

**Goals:**
- Make conflicts visible before lifecycle repair writes project files.
- Preserve current prompt bytes in a durable, checksummed lifecycle archive before replacement.
- Keep files absent from the selected archive and retain ZIP confinement, symlink, size, and rollback checks.

**Non-Goals:**
- Add `ai-prompts` to the general lifecycle backup candidate list.
- Delete destination files that are absent from the selected archive.
- Support replacing file paths with directories or directories with files when that would remove unrelated contents.

## Decisions

- Extend the ZIP restore planner with a validation-only mode that stages and validates the complete archive without committing destination writes. Return all replaceable file conflicts and report incompatible file/directory conflicts as blocked paths.
- In lifecycle repair, show planned conflicts during `--dry-run`. When conflicts exist, require a positive interactive confirmation or explicit `--force`; a declined prompt and a noninteractive run without `--force` return before creating the ordinary lifecycle repair backup.
- For a confirmed replacement, create a timestamped pre-restore archive with the existing ai-prompts archive writer, verify its SHA-256 against the bytes on disk, and retain its archive record after successful repair. If extraction fails, include its project-visible path in the error.
- Compare the destination tree fingerprint before and after creating the pre-restore archive and again immediately before ZIP commit. Compare the actual commit conflict set with the set presented for confirmation. Abort before destination writes if content or conflicts changed.
- Preserve the extractor's staged commit and rollback implementation. The lifecycle repair path passes force only after explicit confirmation or `--force`; the utility defaults to refusing collisions.

## Risks / Trade-offs

- **[Risk]** A pre-restore archive can consume additional disk space and time. **Mitigation:** create it only when regular-file conflicts will be replaced, and retain the existing archive size and source limits.
- **[Risk]** A destination edit during restore could make the reviewed conflict list stale. **Mitigation:** fingerprint the current prompt tree and recheck both content and conflicts immediately before commit.
- **[Risk]** A type conflict cannot be safely applied without removing unrelated destination data. **Mitigation:** report the path and stop restoration; `--force` does not bypass this structural conflict.

## Migration Plan

No data migration is required. Existing retained ZIP archives remain readable. New pre-restore archives use the existing lifecycle archive format and checksum metadata.
