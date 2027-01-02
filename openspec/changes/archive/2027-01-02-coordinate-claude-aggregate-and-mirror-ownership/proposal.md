# Proposal

## Why

Claude aggregate export and per-module mirrors both write to project-root `CLAUDE.md`. Running one after the other currently causes a drift refusal or replaces content owned by the other workflow, and edits around generated content can be lost. A shared ownership model lets both workflows coexist while preserving user-authored text and refusing ambiguous edits before any write.

## What Changes

- Put aggregate export content in its own integrity-checked managed region in `CLAUDE.md`.
- Put per-module include stubs in a separate integrity-checked region, preserving the aggregate and unrelated bytes.
- Make export, mirror, and unlink use one parser and mutation model that validates both regions before writing.
- Preserve old plain-text user files and safely migrate verifiable legacy export and include content; refuse ambiguous or edited ownership with recovery guidance.
- Add regression coverage for both operation orders, multiple stubs and single unlink, drift refusal without byte changes, idempotency, rollback, and Windows copy fallback.

## Capabilities

### New Capabilities

- `cross-platform/claude-file-ownership`: Defines how Claude aggregate exports, per-module include stubs, and user-authored `CLAUDE.md` content coexist safely.

### Modified Capabilities

None.

## Impact

- CLI: Claude adapter and export planning, Claude include-stub planning and mirror transactions.
- Tests: export end-to-end and mirror transaction suites, plus the Claude export golden.
- Documentation: OpenSpec contract for Claude shared-file ownership.
- Tracking: Beads issue `bd-fx4f` and `.augment/coordination.json`.
