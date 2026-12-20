# Design

## Context

Lifecycle repair currently selects `reinstall-core-rules` and runs two installers with `force: true`. The project backup allowlist omits both rule files, and the parallel writes have no pair-level compensation. The existing lifecycle backup restore path validates manifests, sizes, checksums, path containment, and multi-file recovery.

## Goals / Non-Goals

**Goals:**

- Detect edits using exact bytes for the two generated core rules.
- Ask once before replacing edited rules, with a scoped `--force-core-rules` option for noninteractive use.
- Retain and verify a lifecycle backup before any replacement, then identify it in command output.
- Restore the pair if either installer fails after a write.

**Non-Goals:**

- Change repair behavior for other safe fixes or change the existing meaning of `--force`.
- Back up arbitrary project rules or track unrelated files.
- Make every selected lifecycle fix transactional as a group.

## Decisions

### Inspect both rules before mutation

Add an installer utility that reports each exact relative path as missing, byte-identical to generated content, or modified. It returns only state, size, and a checksum; console and JSON conflict summaries contain paths but never rule text. Use byte equality rather than trimmed text so trailing edits are not treated as generated content.

### Require scoped approval

When modified content exists, interactive repair asks for one confirmation covering the listed paths. JSON and noninteractive repair without approval emit a structured `confirmation_required` result and exit without creating a repair backup or changing rule files. `--force-core-rules` authorizes only replacement within an explicitly selected `reinstall-core-rules` fix. Generic `--force` retains its existing lifecycle scope and does not authorize edited rule replacement.

### Validate recovery before writing

Add only the two rule paths to lifecycle backup candidates. After approval, create the normal lifecycle repair backup, validate its full manifest and checksums, and verify that its rule entries match the inspected pre-repair bytes before calling either installer. Existing backup formats remain valid and no arbitrary paths are added.

### Install sequentially and compensate

Run the existing installers one at a time. If either reports failure, restore previously existing core rules from the verified lifecycle backup using the lifecycle restore transaction, then remove files that were absent before repair and created during this attempt. Report the failure, compensation result, and backup path. Keep the backup after successful replacement so normal lifecycle rollback can restore the original bytes.

## Risks / Trade-offs

- A project can edit a rule between inspection and write. Reinspection and backup checksum comparison immediately before installation reject changes observed during approval; no cross-process file lock is introduced.
- If filesystem permissions prevent compensation, repair must report the retained backup and affected paths so recovery remains actionable.
- The two-rule repair is pair-safe, but a separate earlier or later fix in a multi-fix command is outside this transaction boundary.

## Migration Plan

No migration is required. Existing lifecycle backup manifests remain readable. New repair backups add only the two exact rule paths when those files exist.
