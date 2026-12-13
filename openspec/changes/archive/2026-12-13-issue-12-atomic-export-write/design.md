# Design

## Context

`writeFileLF` in `cli/src/commands/export.ts` currently normalizes line endings and writes straight to the destination. `cli/src/utils/coordination-manifest.ts` already stages a unique file beside its destination, writes and flushes it, closes it, and renames it into place, but that sequence is private to manifest persistence. Export preflight and drift decisions happen before the current writer and remain unchanged.

## Goals / Non-Goals

**Goals:**
- Reuse the existing atomic replacement sequence for generated export files.
- Keep the previous destination intact if staging or replacement fails.
- Keep LF normalization, existing file permissions, no-op detection, banners, custom paths, and drift handling intact.
- Keep failures path-specific and avoid exposing raw filesystem errors.

**Non-Goals:**
- Roll back earlier targets that completed before a later target fails.
- Change export content, target selection, or command syntax.
- Add a fallback that deletes the destination before renaming.

## Decisions

- Extract the coordination manifest's same-directory write, flush, close, and rename sequence into a small shared synchronous file utility. Preserve the existing destination mode where available and use an exclusive create for the random temporary path. Keep the coordination manifest's public error mapping at its caller.
- Have `writeFileLF` continue to create parent directories and normalize CRLF and CR to LF before passing the text to the shared helper. Return the byte length of the normalized output as before.
- Use `fs.renameSync` as the only replacement operation. The temporary file is beside the destination, so replacement stays on the same filesystem. If the platform or filesystem refuses replacement, fail closed, keep the prior destination, and remove the staged file; never unlink the destination as a fallback.
- Exercise failures through a mocked `fs` wrapper that delegates to real operations in isolated temporary directories. Inject a partial staged write and a replacement error, then verify prior bytes and cleanup. Keep end-to-end coverage for custom paths, force, no-op, and hand-edit refusal.

## Risks / Trade-offs

- A filesystem may reject replacement because of permissions, sharing rules, or other platform constraints. The command reports the affected path and leaves that destination unchanged; the user can fix the path or permissions and rerun.
- In a multi-target export, outputs completed before a later failure remain completed. The command stops subsequent writes and reports the completed, failed, and unprocessed paths.
