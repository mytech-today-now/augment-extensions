# Design

## Context

See `proposal.md` for the motivation and `specs/mcp-config-integrity/spec.md` for the behavior contract. MCP mutations currently call recursive directory creation before acquiring their adjacent lock. The save routine then follows parent components for its metadata check and same-directory replacement. The module already has a lexical `isPathWithinRoot` helper, but it does not resolve filesystem links.

## Goals / Non-Goals

**Goals:**
- Ensure all mutation filesystem operations use a canonical configuration directory contained in the selected project.
- Detect symlinks and Windows junctions with `lstat` and validate their resolved targets with `realpath`.
- Reject an existing `servers.json` link, including a dangling link, before reading through it or acquiring the write lock.
- Keep the existing lock transaction, atomic rename, mode `0600`, root override support, and sanitized failures.

**Non-Goals:**
- Change MCP configuration loading policy for read-only commands.
- Replace the cross-process lock or atomic-save format.
- Provide race-free filesystem operations against a hostile process concurrently renaming directories; Node's portable path APIs do not expose the required directory-relative operations.

## Decisions

- Add a private MCP path-preparation helper that resolves the selected root, then walks `.augment` and `mcp` one component at a time. Existing components are inspected with `lstat`; links are resolved with `realpath` and accepted only when contained by the canonical root. Non-directories and dangling or escaping links fail closed.
- Create missing directory levels individually after checking their parents, then resolve and validate each created directory. Do not use recursive `mkdir` for this path.
- Return the canonical config directory and pass it through the complete mutation transaction. This avoids returning to the original link-bearing spelling for lock creation, config reading, temporary-file creation, or rename.
- Inspect `servers.json` with `lstat` before reading or writing and reject a symbolic link. This catches dangling destination links that `stat` reports as missing. Keep the existing exclusive temporary file and same-directory rename for ordinary files.
- Perform path validation before lock creation and again immediately before persistence. Convert filesystem errors into the existing sanitized write error with the affected config path and link-specific recovery guidance; never include raw exceptions or file contents.
- Reuse the module's `isPathWithinRoot` helper for containment after realpath. The separate module-system resolver requires the full target to exist and adds a broad dependency that is unnecessary for this two-component path.

## Risks / Trade-offs

- A process able to rename directories concurrently can race a path-based check. Canonical paths and repeated validation reduce this window, but only directory-handle-relative APIs can eliminate it portably; those are outside this change.
- A link that resolves inside the selected project remains usable and is operated on through its canonical target. This preserves intentional in-project layouts while preventing escape.
- Directory creation may leave an empty in-project `.augment` directory if a later component fails validation. No lock, temporary config, or external file is created before rejection.

## Migration Plan

No configuration format migration is needed. Existing ordinary paths continue using the current transaction and permissions. If a mutation reports an unsafe path, inspect the named `.augment`, `mcp`, or `servers.json` entry, remove or retarget only the link that escapes the selected project, then retry. Rollback is a code revert; existing user configuration remains untouched on a rejected path.
