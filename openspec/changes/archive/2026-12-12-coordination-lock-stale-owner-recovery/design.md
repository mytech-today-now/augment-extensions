# Design

## Context

See `proposal.md` for the problem and scope. The current writer creates `<manifest>.lock` with exclusive creation, stores a PID and random token, and releases it in `finally`. Manifest replacement already uses a complete temporary JSON file followed by atomic rename; this design leaves that path unchanged.

The `augx sync beads` command wraps coordination persistence failures before formatting them for CLI output, so lock-timeout recovery guidance must survive that wrapper without exposing raw exceptions.

## Goals / Non-Goals

**Goals:**

- Confirm a lock owner is absent before attempting reclamation.
- Ensure only one process can claim recovery for a particular owner token.
- Preserve bounded waiting and never overwrite an ambiguous lock or manifest.
- Give users the affected lock path and safe next steps without exposing tokens or raw filesystem errors.

**Non-Goals:**

- Distributed locking across hosts or network filesystems.
- Reclaiming legacy or malformed owner records without manual verification.
- Changing manifest serialization or atomic replacement.

## Decisions

### Validate same-host owner identity and process liveness

New lock records include the current hostname, PID, a 32-character random hexadecimal token, and the existing ISO start timestamp. Recovery accepts only a complete record for the current hostname. It uses `process.kill(pid, 0)` as an existence check: a successful check means the PID is occupied, `ESRCH` means absent, and every other result is inconclusive. Any occupied PID is treated as live, including a PID that may have been reused. A foreign host, legacy record without a hostname, invalid token, or inconclusive process check is left untouched.

This favors a false timeout over deleting a lock that may still belong to a writer. It does not claim support for distributed filesystems or hosts that share a hostname.

### Serialize recovery with an owner-token-specific hard link

After confirming absence, a writer creates a hard link beside the lock using a recovery filename derived from the validated owner token. Creating that destination is exclusive: only one contender can claim the same stale owner. The winner re-reads the owner record and checks liveness again before unlinking the original lock. It removes only its recovery marker after the attempt, then retries ordinary exclusive lock creation. A contender that finds the marker waits within the existing bounded timeout.

If hard links are unsupported, the recovery marker already exists, or recovery is interrupted while the original lock remains, the writer fails closed. A marker left after a process crash is ambiguous and is not reclaimed automatically. The diagnostic names the lock path and directs the user to verify all writers are stopped before removing that lock and its matching recovery marker. The random token is never printed.

An age-based cleanup and an unguarded token re-read followed by unlink were rejected: age does not prove owner death, and two reclaimers could both pass a read check and one could remove the other's new lock.

### Keep failures actionable and bounded

All owner and recovery failures continue waiting only until the current lock timeout. The final error includes the absolute lock path, a validated owner PID when available, a concise reason, and safe recovery steps. It does not include owner tokens, raw exception messages, or stacks.

## Risks / Trade-offs

- **Hard links unavailable on a filesystem** → Leave the lock untouched and give manual recovery steps; local NTFS is the tested target for this change.
- **Recovery process exits after claiming the marker but before removing the original lock** → Later writers see an ambiguous marker and fail closed for manual recovery rather than risking concurrent entry.
- **PID reuse or permission restrictions** → Treat an occupied PID or any liveness error other than `ESRCH` as live or unknown, so recovery may time out but cannot reclaim on uncertain evidence.
- **Same-host assumption on shared storage** → Store and compare hostnames, but do not claim distributed-lock safety; remote or duplicate-hostname deployments need external coordination or manual recovery.

## Migration Plan

No manifest schema changes are needed. Newly created lock files include the host field. Existing lock files without it remain untouched and the error explains how to verify and remove a stale lock manually. Reverting the code requires no manifest migration; do not automatically delete recovery markers during rollback.
