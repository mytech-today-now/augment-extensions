# Proposal

## Why

When recursive `fs.watch` is unavailable, Augx opens one watcher for every OpenSpec directory without a bound. Large trees can consume excessive watcher resources, and a tree that grows beyond the supported capacity can leave the process watching only part of OpenSpec.

## What Changes

- Preflight the OpenSpec directory tree before opening fallback watchers and cap fallback coverage at 512 directories.
- Refuse over-limit trees with the affected path, the limit, and safe next steps; never start partial fallback coverage.
- Close all active watchers if fallback setup fails or a later tree change exceeds the limit.
- Add regressions for below, at, and above the limit, setup failure cleanup, and growth beyond the limit.

## Capabilities

### New Capabilities

- `coordination-watch`: bounded, complete directory watching and cleanup for automatic coordination sync.

### Modified Capabilities

None.

## Impact

The change affects `cli/src/utils/auto-sync.ts` and its Jest suite, and adds the `coordination-watch` specification. The recursive watch path, sync data contracts, CLI options, and dependencies remain unchanged.
