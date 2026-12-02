# Proposal

## Why

The dynamic skill loader can return a previously cached graph before applying the current request's token limit or dependency mode. Its skill-ID-only cache can also cross project boundaries and preserve stale source content, so callers may receive context outside the scope they requested.

## What Changes

- Scope in-memory cache entries to the resolved project, source skill path, and dependency-resolution mode.
- Revalidate cached graph sources and apply the current request's token budget before returning any cached result.
- Keep returned results isolated from later callers and keep failed reads or dependency graphs out of the successful cache.
- Preserve `cache: false` as a fresh resolution path and provide a recoverable budget error that leaves the caller's limit unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `skill-dependency-resolution`: define request-correct cache reuse, source invalidation, and explicit budget recovery for dynamic skill loads.

## Impact

The change affects `cli/src/utils/skill-system.ts`, the CLI skill injection command, GUI injection recovery, their focused tests, and the existing skill dependency resolution specification. It changes no command options, skill metadata format, dependencies, or persistent storage.
