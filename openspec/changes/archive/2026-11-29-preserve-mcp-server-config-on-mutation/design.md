# Design

## Context

See `proposal.md` for the failure being fixed and `specs/mcp-config-integrity/spec.md` for the behavior contract. The current loader returns `[]` for both an absent file and any read or parse failure, while the saver rewrites only `{ servers: [...] }` directly to the destination.

## Goals / Non-Goals

**Goals:**
- Keep missing-file initialization distinct from every failed or invalid read.
- Preserve the parsed document and all unrelated server entries through mutations.
- Ensure a failed save cannot truncate the existing file and diagnostics cannot reveal configuration contents.

**Non-Goals:**
- Change MCP transports, command dispatch, or the public `augx mcp` command set.
- Add dependencies or recover configuration automatically.

## Decisions

- Parse into a document object and validate the top-level object, `servers` array, and each server entry before any mutation. Keep a copy of the parsed document so successful changes replace only its `servers` property. A genuinely absent path yields an empty initial document; malformed JSON, read failures, and invalid shapes raise a typed configuration-read error.
- Keep `loadMCPConfigs()` returning its existing server array for callers, but make it throw on invalid input. Add and remove use the validated document so they can preserve unknown top-level fields. Existing command handlers continue to turn thrown errors into nonzero CLI outcomes.
- Serialize the fully validated replacement before touching the destination. Write it exclusively to a uniquely named temporary file in the same directory, preserve an existing file mode (use a restrictive mode for first creation), then rename it over the destination. Never delete or truncate the original as a fallback. Clean up the temporary file after a failed write or rename.
- Use sanitized typed errors for read/validation failures and for directory creation, temporary write, and rename failures. Do not attach parser text or raw filesystem messages to user-facing errors because configuration entries may contain environment values.
- Add fault-injected filesystem tests around the existing temporary-directory fixtures, CLI command tests for nonzero outcomes and messages, and README recovery guidance.

## Risks / Trade-offs

- **A damaged configuration needs operator recovery** -> The error and README direct the operator to retain the damaged file and restore a known-good copy before retrying.
- **Atomic rename behavior differs by filesystem** -> Keep the temporary file in the same directory and fail closed if rename is not supported; never unlink the destination to simulate replacement.
- **Strict validation may expose previously tolerated invalid documents** -> Report the generic recovery message and make no changes; valid unknown fields remain preserved.

## Migration Plan

No migration is needed. Existing valid documents continue to load. Operators with malformed or unreadable files restore a known-good copy before retrying a mutation.
