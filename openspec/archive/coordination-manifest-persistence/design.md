# Design

## Context

Beads currently stages a temporary JSON file and renames it over the manifest, while OpenSpec, mirrors, skill registration, and file tracking write snapshots directly. The callers are synchronous Node.js CLI operations, so a synchronous cross-process critical section fits their existing contracts. See proposal.md for the motivating failure.

## Goals / Non-Goals

**Goals:**
- Give all built-in coordination writers one serialized read-modify-write path.
- Keep each update scoped to the sections it owns while preserving every other parsed key.
- Ensure a failed candidate write or replacement does not truncate the current manifest.
- Keep lock waiting bounded and return a failure without writing when the lock stays held.

**Non-Goals:**
- Coordinate arbitrary external programs that ignore the Augx lock file.
- Change manifest schemas, task ownership, or command syntax.
- Recover automatically from a process that terminates while holding the lock.

## Decisions

### Use an exclusive sidecar file for cross-process serialization

The shared persistence utility will create a sibling lock file with Node's exclusive `openSync(..., 'wx')` mode. The creator records a process ID and unique ownership token. Contenders retry with a short synchronous sleep until the lock is released or a bounded timeout expires. A writer rereads the target only after acquiring the lock, runs its mutation against that current object, and releases only the lock file bearing its token.

Exclusive file creation is provided by the local filesystem on Windows and POSIX, so separate Augx processes using the same local manifest path serialize on both platforms. Network filesystems and other mounts with weaker create/rename guarantees are outside the tested contract. A crashed owner can leave a sidecar behind; the next writer times out safely, and an operator must remove that lock only after confirming its recorded process is no longer running.

### Keep mutations inside the persistence transaction

Beads and OpenSpec snapshot inputs can be read and validated before taking the lock. Their manifest changes are then applied to the freshly reread data. File-tracking rules, mirror entries, and skill registration are recalculated or assigned inside the transaction. This avoids merging whole stale snapshots and keeps updates to different sections or keys independent.

### Stage and atomically replace the manifest

The utility serializes complete JSON to a uniquely named temporary file in the manifest directory, writes and flushes that file, then renames it over the target. A failed write or rename cleans up the temporary file and leaves the existing target untouched. The lock is released in a `finally` path. Existing Beads diagnostics continue to map persistence errors to their safe operation code.

### Preserve simple read APIs

Read-only manifest helpers remain available to callers. Mutating APIs use the shared transaction callback rather than accepting a snapshot for blind replacement. Mirror command setup may read the manifest before doing file materialization, but persisting its resulting module record merges that record into the latest `mirrors` block under the lock.

## Risks / Trade-offs

- [A process can stop while holding the lock] → The bounded wait leaves the manifest unchanged and reports the lock owner PID; manual cleanup is required after confirming that process is gone.
- [Filesystem semantics vary on network mounts] → The guaranteed cross-process behavior is limited to local filesystems with atomic exclusive creation and same-directory rename semantics; network mounts remain unverified.
- [Synchronous lock waiting blocks the current CLI process] → Updates are short and synchronous today; a bounded timeout prevents indefinite waits.

## Migration Plan

Route all in-repository writers through the shared update function, retain compatibility wrappers only where an internal caller still needs them, and run isolated tests that exercise concurrent processes and injected replacement failures. No data migration is needed. Rollback can restore the prior code while leaving existing manifests readable; a leftover lock file must be checked and removed separately if its owner has exited.
