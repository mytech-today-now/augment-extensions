# Proposal

## Why

Malformed skill metadata can make dependency resolution recurse until the Node.js stack is exhausted, preventing an otherwise valid interactive skill injection. Cycle detection currently happens nowhere before the token-budget check, so it cannot contain this local availability failure.

## What Changes

- Track the active dependency path and reject cycles before descending, with a concise chain made only from validated skill identifiers.
- Bound dependency depth and resolution visits while preserving path-local handling of shared dependencies and existing token accounting.
- Keep failed resolution results out of the cache and make GUI injection report a recoverable error that preserves the selected skill and menu path.
- Cover self-cycles, multi-node cycles, graph limits, valid dependency shapes, retry after correction, and GUI menu recovery.

## Capabilities

### New Capabilities

- `skill-dependency-resolution`: Load skill dependency graphs with bounded traversal, preserve valid shared dependency graphs, and report recoverable failures during GUI injection.

### Modified Capabilities

None.

## Impact

The change affects `cli/src/utils/skill-system.ts`, `cli/src/commands/gui.ts`, and their unit tests. It changes no public command syntax, skill metadata, dependency declarations, execution behavior, or dependencies.
