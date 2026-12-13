# Design

## Context

See proposal.md - Why. `mirrorModule` already plans all targets and snapshots them before mutation, then commits linked config and mirror ownership after applying the target actions. Its catch block restores snapshots only while the process remains alive. Existing rollback checks compare current targets with the operation's expected writes, and the current mirror manifest records ownership per module.

The new capability in `specs/cross-platform/mirror-operation-recovery/spec.md` defines the observable behavior. Recovery must run before later link, copy-refresh, and unlink mutations and must retain current conflict checks.

## Goals / Non-Goals

**Goals:**
- Make a mirror transaction recoverable after process termination at any target write.
- Recover the interrupted transaction idempotently, including a stop during recovery.
- Preserve target content and ownership changed after the interruption.
- Keep the existing exception rollback path and avoid a new dependency.

**Non-Goals:**
- Recover arbitrary manual changes to `.augment/coordination.json` or `.augment/extensions.json`.
- Automatically resolve a target that was edited after interruption.
- Change export behavior or the mirror ownership schema.

## Decisions

### Store a write-ahead journal beside existing recovery records

Write a uniquely named operation journal under `.augment/mirror-recovery/` before changing any target. Create it through a checked, non-symlink recovery directory; stage and flush the complete record before atomically renaming it into place. Record the module, project-relative target paths, prior snapshots, each action's allowed resulting state, and the module's prior ownership entries. After all target actions finish, durably add the exact attempted entries before invoking the existing metadata commit callback.

The allowed result states are derived during planning: materialized copies match the source digest, symlinks point to the planned source, generated files match their rendered digest, pruned targets are missing, and unchanged targets retain their prior snapshot. This covers a process stop between target replacement and the next in-memory bookkeeping step.

Alternative considered: write a recovery record only from the catch block. It cannot run after process termination, so it does not close the reported gap.

### Reconcile before mirror mutations using ownership and byte-state checks

On link, copy refresh, and unlink, inspect journals for the affected module before the first target mutation. Validate the journal shape, contained target paths, current manifest ownership, and that no other module claims a target. If current ownership equals the attempted entries and targets still match the expected completed state, finalize by removing the journal. If ownership remains at the prior entries, first preflight every target: each must still match either its prior snapshot or an allowed operation result. Then restore result-matching targets to their prior snapshots. Retain the journal and stop before recovery writes when any path or ownership value is unexpected.

Alternative considered: blindly restore every snapshot. That could overwrite a user edit made after the process stopped and is rejected.

### Preserve the caught-exception rollback boundary

Keep the current in-process rollback loop. Remove the operation journal after a successful rollback; leave it available when rollback is incomplete so a later run can retry the same guarded reconciliation. Keep existing recovery records and diagnostics for rollback failures. After a successful metadata commit, treat a journal cleanup failure as a committed operation; the next run can verify ownership and finalize it.

## Risks / Trade-offs

- [A user edit blocks the affected module's recovery until reviewed] -> Leave the target and journal intact, name the affected paths, and do not allow that transaction to proceed with destructive writes.
- [A process can stop during recovery] -> Keep the journal until every path is restored and verify both prior and expected states on each retry.
- [A malformed or changed journal cannot prove ownership] -> Fail closed, preserve it and all targets, and report the journal path with safe inspection steps.

## Migration Plan

No data migration is needed. New journal files are created only for mirror operations that can mutate targets. On success or safe rollback they are removed. Existing manual recovery records are not interpreted as operation journals. If recovery is blocked, preserve the journal and target, inspect the named target and `.augment/coordination.json`, reconcile ownership or restore the journaled state only after confirming the content, then retry the command.

## Open Questions

None.
