# Design

## Context

`stageLifecycleBackup` verifies the complete backup before the restore enters the `.augment/extensions.json` transaction. The callback then commits config and other targets sequentially. The config helper provides locking and atomic single-file replacement; it does not roll back files committed earlier in the callback.

## Goals / Non-Goals

**Goals:**
- Make the pre-restore state available on disk before the first target replacement.
- Compensate committed targets in reverse order and preserve each original file mode.
- Keep the existing config lock and validated config replacement for the forward commit.
- Make failed compensation explicit and leave enough recovery data for manual restoration.

**Non-Goals:**
- Add automatic recovery replay after process termination.
- Change the lifecycle backup manifest, its checksum rules, or the set of backup candidates.

## Decisions

1. Capture the target set inside `withExtensionsConfigTransaction`, after the existing full backup preflight. Use a unique directory beneath `.augment/lifecycle/restore-recovery`, validate each output component with the lifecycle no-follow checks, and store one recovery file per existing target plus a manifest containing relative target paths, original modes, existence, sizes, and checksums. Record absent targets in the manifest. Flush each recovery file and the manifest before beginning replacement, and flush directory entries where the platform supports it. This keeps original bytes out of memory as the only recovery source and gives compensation failure a stable, inspectable location.
2. Keep forward writes unchanged: `.augment/extensions.json` continues through the config transaction, and other staged files keep their atomic same-directory replacement. Track each completed replacement. On failure, walk completed targets in reverse order; restore original bytes and modes or remove targets that were initially absent. Revalidate target paths before compensation.
3. If every compensation succeeds, remove the temporary recovery directory and report the original commit failure. If any compensation or required cleanup fails, retain the recovery directory and throw a typed partial-recovery or cleanup error naming the relative recovery path and affected target paths. Do not include file contents or raw filesystem exceptions in diagnostics.
4. Use the existing atomic config writer for config compensation while the transaction lock is held, with an optional mode override so the original bytes and mode are restored together. This keeps same-directory replacement and regular-file checks while allowing exact restoration of a pre-existing invalid config.

## Risks / Trade-offs

- [Filesystem also denies compensation] → Keep all pre-restore files and the manifest, then report the recovery directory and affected paths for manual recovery.
- [Process exits during commit] → Recovery files and the manifest are flushed before writes and remain until all replacements complete; automatic replay is out of scope, so an interrupted operation may require manual recovery from the retained manifest.
- [Windows cannot reliably flush directory entries through Node's filesystem API] → Recovery file contents are fsynced; persistence of the new directory entries across sudden power loss depends on filesystem behavior.
- [Recovery storage cannot be prepared or flushed] → Abort before changing any target and clean up only the operation's own incomplete recovery directory.
