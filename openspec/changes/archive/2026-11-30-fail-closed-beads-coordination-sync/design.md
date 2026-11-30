# Design

## Context

See proposal.md for the failure being addressed. The current reader treats a missing export as an empty task set and skips malformed lines. The current writer mutates the parsed manifest and overwrites it directly. Native Beads owns the Dolt database and refreshes `.beads/issues.jsonl`; Augx only reads that compatibility snapshot.

The installed Beads schema requires issue IDs, titles, priorities, and timestamps. This checkout's current snapshot also carries status and dependency information in `metadata.legacy.blocked_by` and `metadata.legacy.dependency_attributes`, so relationship validation must cover both direct fields and the compatibility metadata shape.

## Goals / Non-Goals

**Goals:**

- Reject unavailable, malformed, incomplete, duplicate, or internally inconsistent snapshots before reading a candidate task set for pruning.
- Make empty-snapshot deletion a one-run explicit choice in the CLI and utility API.
- Preserve existing coordination relationships and extension keys while planning changes.
- Ensure failed persistence leaves the previous manifest in place and produces a safe operation code.

**Non-Goals:**

- Repair, export, migrate, or write native Beads state.
- Change task naming conventions or redesign the coordination manifest schema.
- Infer approval for empty snapshots from watch mode, migration mode, or `sync all` defaults.

## Decisions

1. **Parse the whole JSONL snapshot strictly.** Ignore whitespace-only lines, but reject every non-JSON line, non-object record, invalid required field, duplicate ID, or unresolved dependency. Validate known direct `dependencies`, `blocked_by`, and `blocks` fields, plus the legacy metadata relationship arrays used by the current compatibility export. Relationship endpoints must exist in the snapshot; a metadata edge may be repeated on a record other than its source, so validation does not require `issue_id` to equal the containing record ID. Do not log record text or values.

2. **Keep a valid empty snapshot distinct from unavailable input.** Reading an absent file or a read error is an incomplete snapshot. A readable snapshot with no records is complete, but synchronization rejects it by default. `augx sync beads --allow-empty` and `augx sync all --allow-empty-beads` provide one-run approval. Watch and migration paths never opt in implicitly.

3. **Build a candidate without replacing hand-maintained relationships.** Read and validate every task before cloning the manifest. Update status for existing tasks, add validated new tasks, and remove absent task-map entries only after the snapshot passes all checks. Retain existing relationship arrays and every unrelated key. For new tasks, map only validated relationships supplied by the record; preserve current spec/rule linking behavior.

4. **Write through a same-directory temporary file and rename.** Serialize the complete candidate, write it to a unique sibling file, and rename it over the manifest only after the write succeeds. Clean up a failed temporary write. Convert persistence errors to a stable internal error class; command surfaces report `AUGX_BEADS_SYNC_PERSIST_FAILED` without exposing file content or raw operating-system messages.

5. **Use consistent safe failure handling across callers.** The interactive sync commands print the exact incomplete-snapshot message and do not print success counts. Watch mode prints that same message. Migration must not restore its backup over the manifest after a Beads sync error because the sync has not committed a candidate; its existing OpenSpec rollback behavior remains outside this change.

6. **Test with disposable directories.** Unit and mocked-I/O tests exercise malformed records, missing/read-failed files, missing IDs, unresolved edges, empty-policy behavior, and atomic-write failure. Integration tests copy a fixture manifest to a backup before an approved prune, then verify counts, relationships, unrelated keys, and unchanged compatibility/native inputs. No test invokes a mutating native Beads database operation.

## Risks / Trade-offs

- [Strict relationship validation can reject an export that already contains a dangling edge] → This is intentional: such a snapshot is not safe deletion authority. The error remains sanitized and does not alter the manifest.
- [An explicit empty-snapshot option can still be misused] → Keep it opt-in per command invocation, document its destructive effect on the derived task map, and never enable it in watch mode.
- [Atomic replacement can fail on a filesystem that rejects rename-over-existing] → Use a temporary file in the same directory and fail without deleting the destination; cover the failure path with mocked I/O.

## Migration Plan

No data migration is required. Normal non-empty exports continue to sync when they satisfy validation. Empty exports now stop by default; an operator who intentionally wants to clear the derived task map can rerun that command with its explicit empty-snapshot flag. The native Beads database and compatibility export remain the recovery sources for rebuilding the derived map.
