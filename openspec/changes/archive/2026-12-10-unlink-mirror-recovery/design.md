# Design

## Context

`mirrorModule` already plans all link targets and snapshots filesystem state so it can roll back target, stub, and metadata failures. Unlink currently bypasses that transaction: the command writes `.augment/extensions.json` before sequential target cleanup, and collections commit their linked-module change only after incremental cleanup.

## Goals / Non-Goals

**Goals:**

- Apply one preflight and rollback boundary to single-module and collection unlink.
- Keep extension config and mirror ownership unchanged when cleanup or persistence fails.
- Preserve hand-edited targets and fail before mutation so linked config and ownership entries remain consistent.
- Keep the command surface and existing dependency behavior unchanged.

**Non-Goals:**

- Change link or export semantics, redesign collection dependencies, or remove user-created backups.
- Guarantee rollback across process termination or hardware failure between atomic file replacements.

## Decisions

- Reuse the mirror runner's contained-path checks, target snapshots, guarded restore logic, and `.augment/mirror-recovery/` record for filesystem rollback. Plan every target and the combined Claude stub update before deleting anything. Re-evaluate managed state at mutation time and preserve a target that no longer matches its snapshot.
- Treat all modules in a collection as one transaction. Preflight every target and abort before mutation when any is hand-edited. Otherwise remove eligible targets, strip all affected Claude stubs in one write, update all affected mirror entries in one compare-and-save operation, then commit config. Remove entries only for deleted or already-absent targets.
- Persist the shortened extension config last through a same-directory temporary file and rename. If that save fails, conditionally restore the previous mirror entries, then roll back targets and stubs. This keeps the original linked-module record authoritative on failure.
- If rollback cannot restore a target or ownership metadata because state changed or I/O failed, preserve the current content, report the exact state that needs attention, and provide a recovery record or a command to relink the affected module.

## Risks / Trade-offs

- Two separate manifests cannot be replaced atomically as one filesystem operation. The ordered commits and conditional rollback keep expected failures recoverable; an unrollbackable metadata failure is reported with the current manifest state and repair steps.
- A concurrent link or edit can invalidate the plan. Compare-before-save checks prevent overwriting newer mirror ownership, and snapshot checks prevent replacing newer target content.
- Restoring removed targets may fail because of permissions or another process. The runner preserves changed content and writes a recovery record when it can.

## Migration Plan

No migration is needed. Existing mirror entries and linked-module configs keep their current formats. After implementation, archive this change through the repository's OpenSpec workflow.
