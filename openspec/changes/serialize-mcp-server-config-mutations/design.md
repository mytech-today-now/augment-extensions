# Design

## Context

`addMCPServer` and `removeMCPServer` currently read and validate `servers.json`, mutate its `servers` array, and call the atomic save routine without coordinating separate processes. The save already stages a unique temporary file in the config directory and uses mode `0600`; those properties remain the commit boundary.

## Goals / Non-Goals

**Goals:**
- Serialize MCP add and remove operations across CLI processes.
- Keep read, document validation, mutation, and atomic save within one lock interval.
- Keep diagnostics actionable and sanitized if locking or persistence fails.

**Non-Goals:**
- Change transport validation, environment reference handling, server ordering, or CLI arguments.
- Automatically remove an abandoned lock when its owner process may still be active.

## Decisions

- Use an exclusive lock file adjacent to `.augment/mcp/servers.json`, acquired with exclusive file creation. The file records only a process ID, random ownership token, and timestamp. This follows the repository's existing config-lock pattern and works across CLI processes without a dependency.
- Bound lock acquisition with a short retry interval and a finite timeout. On timeout, fail before reading or writing the config and report both paths plus instructions to confirm the recorded process has stopped before deleting that exact lock file.
- Acquire the lock before reading the document. Re-read and validate under the lock, apply the operation, and call the existing same-directory atomic save before releasing the lock. A remove for an absent server returns without writing.
- Release only a lock whose token still matches this process's token. Keep best-effort temporary-file cleanup and sanitized write/rename errors; include the config path and safe recovery steps without retaining raw filesystem exceptions.

## Risks / Trade-offs

- A process crash can leave a lock file and temporarily block MCP mutations. The bounded timeout and owner/path recovery message make this fail closed; automatic stale-lock deletion is excluded because another process might still own it.
- The lock depends on atomic exclusive file creation in the configuration directory. This matches the repository's other config transactions; filesystems without that primitive fail closed.
- The existing save always restricts replacements to `0600`; failure tests will also verify that the original mode survives when staging or rename fails.

## Migration Plan

No data migration is required. Existing MCP configuration remains readable and is re-read under the lock before each mutation. If an interrupted process leaves a lock, confirm its recorded process is no longer running, inspect the exact lock path reported by Augx, remove that file, then retry the command.
