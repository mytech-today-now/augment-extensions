# Design

## Context

The update command reads module versions from the installed local module tree and persists eligible version changes to `.augment/extensions.json`. Mirror ownership and copy digests live separately in `.augment/coordination.json`; `mirror-runner` already provides target drift checks, file snapshots, rollback, and guarded manifest persistence. See proposal.md for the motivation and `specs/automatic-module-context/spec.md` for the required behavior.

## Goals / Non-Goals

**Goals:**

- Reconcile recorded copy targets only after module metadata persistence succeeds.
- Keep copy target and ownership digest changes inside the existing mirror transaction.
- Report each failed target while allowing other targets and modules to finish.
- Make a subsequent targeted update a safe retry when the module version is already current.

**Non-Goals:**

- Do not create new mirror targets, prune renamed rules, or change the set of linked mirror tools during update.
- Do not modify symlink targets or mirror selection.
- Do not add a force option to `augx update`.

## Decisions

1. Resolve the same local module content used by `augx link --mirror`, and read ownership from `coordination.json#mirrors[moduleId]`. A recorded copy entry must match a currently desired source and target before it can be refreshed. This avoids treating arbitrary paths as Augx-owned.
2. Refresh one recorded target at a time through `mirrorModule`, with its manifest commit callback. For Claude Code, pass only the recorded rule and suppress include-stub reconciliation. This reuses copy ownership checks and rollback while leaving unrelated targets untouched. A failure on one target does not undo successful targets; each failed target remains retryable.
3. For generated single-file mirrors, compare the current target with its recorded digest before update refresh. A mismatch is treated as a user edit, even when the module source hash also changed. Normal link operations retain their explicit force path, which backs up a generated target before replacement.
4. Refresh candidates include modules whose local source version equals their linked version. This lets `augx update --module` retry a prior mirror failure without changing `.augment/extensions.json`. Pinned modules and modules whose local source is older are not refreshed.
5. Store mirror results separately from module version outcomes. Any mirror failure contributes to the update exit code, and diagnostics include the project-relative target and a relink action.

## Risks / Trade-offs

- [Partial refresh] Some targets can refresh before another target fails. Each target commits its digest with its file transaction, and the aggregate outcome names the failed targets for a safe retry.
- [Legacy mirror metadata without a digest] An existing generated copy with no recorded digest cannot be verified safely. Update reports the target and recommends a reviewed `augx link --mirror <tool> --force` operation, which creates a backup.
- [Concurrent edits] A target or mirror record can change during refresh. Existing snapshot checks and compare-and-save manifest persistence roll back that target and report failure.

## Migration Plan

No manifest migration is required. Existing copy entries with valid digests refresh automatically. Existing generated copy entries without digests remain untouched until the user reviews the target and explicitly relinks with force.
