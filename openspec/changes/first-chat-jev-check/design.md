# First-chat Jev check

## Flow

1. Automatic setup validates all host assets before changes, installs only owned entries, and persists a pending check tied to host registration.
2. SessionStart or the first UserPromptSubmit injects a short instruction once per session while the check is pending. Hooks never read transcripts, send prompt text, call TypeSafe, or mark the check verified.
3. The chat agent calls `verify_chat` with an empty object. The server constructs a fixed public startup-failure classification sample. At most one request is reserved through the existing automatic adapter. Repeated calls reuse the saved result; a crash or failure never silently retries.
4. A validated SDK response received through the MCP tool handler saves verification time and provenance. A successful ordinary `judge` call also completes a pending or failed check. Neither CLI probes nor MCP initialize/tools/list create success evidence.
5. Later hooks stay silent after a recorded attempt. Doctor and init explain the saved result. Disabling automatic use takes effect before owned host entries are removed; state and cumulative usage are retained.

## Boundaries

Use a project-local writer lock, bounded JSON, atomic writes, the existing saved data-class and cumulative request limits, and fail-closed registration checks. Deduplicate the fixed check by trusted registration identity in the local ledger; that identity never enters provider context or public tool arguments. Retain unrelated hook groups and permissions. Track new hook entries in the existing chat ownership receipt, including interrupted writes. Missing credentials, exhausted budgets, denied public data, malformed provider answers and cancellation produce a redacted failure, never verification.

The completed state means a guided MCP tool call received a valid provider response. A caller identity or local receipt is not cryptographic host attestation, and a scripted fixture is not evidence of real model selection. Report tests and live host evidence separately.
