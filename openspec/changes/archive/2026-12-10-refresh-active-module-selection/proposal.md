# Proposal

## Why

The context refresh hook saves a session selection, but it restores that selection only when a continuation prompt matches no new module. A continuing prompt that introduces another relevant linked module therefore drops still-active guidance, and saved state can include rules later omitted by source validation or the context budget.

## What Changes

- Define deterministic continuation, topic-change, and unrelated-prompt selection behavior.
- Merge newly relevant linked modules into a continuing task selection while deduplicating modules and rule paths.
- Replace stale selection for a topic change and clear it for an unrelated prompt.
- Persist the exact current rule paths included in refreshed context after source validation and budget handling.
- Add focused tests for selection transitions, saved state, and failures that must not retain stale guidance.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `automatic-module-context`: Specify selection transitions across prompts and require session state to match the refreshed active rule set.

## Impact

The change affects `cli/src/lib/context-refresh.ts`, `tests/automatic-module-context.test.ts`, and the automatic-module-context OpenSpec delta. Host registrations, linked module pins, and project manifests do not change. Live refresh remains limited to Codex and Claude Code.
