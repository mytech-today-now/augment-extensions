# Proposal

## Why

`augx init beads` currently creates empty legacy JSONL and config files, then reports success even when no native Beads database exists. That can make a fresh project appear ready while Beads' embedded Dolt store remains uninitialized.

## What Changes

- Replace Beads file creation with a bounded, read-only readiness check against the target project's Beads CLI and embedded Dolt database.
- Report separate outcomes for a ready store, a missing CLI, an uninitialized store, and a store whose readiness could not be verified.
- Keep plain Augx initialization and OpenSpec-only initialization independent from Beads readiness.
- Add regression coverage for unavailable Beads and ready native stores, including preservation of existing store identity and issue data.

## Capabilities

### New Capabilities

- `beads-init-readiness`: Describes how Augx checks and reports native Beads embedded-Dolt readiness without creating or overwriting Beads files.

### Modified Capabilities

None.

## Impact

- `cli/src/commands/init.ts` and `cli/src/cli.ts`
- `cli/src/commands/__tests__/init.test.ts`
- CLI usage guidance in `README.md` and `AGENTS.md`
- No new dependencies or native-store migrations
