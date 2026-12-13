# Design

## Context

See `proposal.md` for motivation. `exportCommand` currently combines destination resolution, reads, drift checks, writes, and outcome reporting in one adapter loop. `assessDrift` remains the source of truth for no-op, regeneration, and hand-edit detection.

## Goals / Non-Goals

**Goals:**

- Finish destination resolution and read/drift assessment for all selected adapters before writing any target.
- Preserve current adapter content, source hashes, `--force`, `--dry-run`, no-op, and custom output-path behavior.
- On a commit-time I/O failure, stop later writes and explain the exact completed, failed, and unprocessed paths without exposing raw exception details.

**Non-Goals:**

- Provide a filesystem transaction spanning multiple assistant-tool destinations.
- Change mirror operations, export formats, module resolution, or source-hash behavior.

## Decisions

### Build export plans before committing

Resolve each destination and aggregate its content first, then read all existing targets and store each `assessDrift` result in a plan. A read failure or any unforced drift blocks the entire commit phase. `--dry-run` consumes the same plan and prints projected sizes without reaching the writer.

This keeps `assessDrift` authoritative and makes a later refusal visible before any output changes. The alternative, retaining a single plan/check/write loop, is the behavior that creates the reported partial export.

### Stop at the first commit error and report exact paths

Commit planned writes in adapter order. On the first write error, mark that destination as potentially partial, stop before later destinations, and report prior successful paths plus all unprocessed paths. Give recovery steps to preserve any user content, fix access to the failed path, and rerun; recommend `--force` only when the interrupted file now needs regeneration after its contents have been reviewed.

The alternative is rollback across multiple files. That requires retaining backups and restoring them safely across platform-specific rename and permission behavior. Path-specific reporting satisfies the recovery contract while preserving the current per-file write behavior.

### Keep diagnostics path-specific and sanitized

Report the operation and destination path, but not `Error.message`, stack traces, or other raw exception detail. Preflight read errors report that no export outputs were written. Commit errors distinguish written, possibly partial, and untouched destinations.

## Risks / Trade-offs

- [A later filesystem failure can still leave earlier targets updated] → Stop immediately and list every completed, failed, and unprocessed path with recovery steps.
- [The failed target may have been truncated or partially written] → Label it as possibly partial and tell the user to inspect and preserve any content before retrying; use `--force` only after review.
- [A permission or disk failure can recur during recovery] → Keep the command's error focused on the affected path and the action needed to restore write access.

## Migration Plan

No data migration is required. Existing files remain protected from overwrite on drift unless `--force` is supplied. After a reported commit failure, inspect the named failed path, preserve any needed user content, resolve the filesystem issue, and rerun the same export command. Use `--force` only if the failed output is no longer a valid generated file and its current content has been reviewed.
