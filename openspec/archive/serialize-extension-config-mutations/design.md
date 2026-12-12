# Design

## Context

The extension-config utility already validates reads and writes through a same-directory atomic replacement. It has no cross-process serialization. The coordination-manifest utility has a bounded exclusive-create lock that provides a local pattern. Several commands read the config before doing asynchronous work and persist a derived snapshot later, so locking only the low-level rename would not prevent stale overwrites. See the proposal and `specs/extensions-config-persistence/spec.md` for the problem and contract.

## Goals / Non-Goals

**Goals:**

- Give every extension-config read-modify-write workflow one shared lock path and transaction boundary.
- Re-read the current config under that lock, validate each candidate, and retain the existing atomic replacement and conditional rollback behavior.
- Keep diagnostics actionable and free of raw exception stacks.

**Non-Goals:**

- Change the JSON schema, directory layout, or atomic replacement format.
- Coordinate older Augx binaries or external editors that do not honor the lock.
- Automatically remove a lock left by a crashed process.

## Decisions

- Use a stable sibling lock file, `.augment/extensions.json.lock`, created with exclusive file creation. Use a bounded wait with the existing coordination lock's retry cadence. Store a process ID and random ownership token; release only the lock whose token still matches. A lock timeout fails before mutation and names the config and lock paths with safe inspection and retry steps.
- Expose synchronous and asynchronous forms of one transaction API. The API acquires the lock before reading and validating, supplies the fresh snapshot and original bytes to the operation, validates candidates before commit, and holds the lock across command side effects and guarded restoration. This covers workflows such as mirror link/unlink that span the config and other project files.
- Keep the same-directory atomic writer as the only commit mechanism. Failed writes or renames report the affected config path and confirm that the old bytes remain; the underlying exception stack is not included in CLI diagnostics.
- Do not break locks based on age. A slow command could still own the lock, so recovery instructs the user to inspect the recorded process and remove the exact lock only after confirming that process has stopped.
- Test real child processes against one temporary project. A test-only read rendezvous captures both initial snapshots when running against the old lockless implementation, making the lost-update regression deterministic; the rendezvous is bypassed when the new lock is present. Add isolated write and rename failures to confirm original bytes remain intact.

## Risks / Trade-offs

- A command that holds the lock for a long external or filesystem operation delays other writers. The wait timeout applies to waiting processes, not to a valid lock owner; keep lock scope to the full mutation workflow and avoid unrelated CLI update work.
- A process crash can leave a lock file. Failing closed and requiring a checked manual cleanup avoids unsafe stale-lock deletion but adds a recovery step.
- Older Augx versions and hand edits do not participate in this protocol. The guarantee applies to updated Augx writers; atomic replacement still protects file integrity for other writers.

## Migration Plan

No data migration is needed. Existing configurations remain readable. New writers create the sibling lock on demand; upgrade and recovery paths use the same transaction boundary. If rollback is required, use the existing guarded restore behavior and remove a leftover lock only after confirming its owner process is no longer active.
