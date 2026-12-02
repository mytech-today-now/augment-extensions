# Design

## Context

See `proposal.md` for the motivating defect. The loader currently discovers skills from the active project, resolves dependency graphs synchronously, and stores completed roots in a process-local map. `loadSkillsBatch` uses the same loader, while the CLI and GUI inject the returned graph.

## Goals / Non-Goals

**Goals:**

- Make cache reuse honor each call's dependency mode and token limit.
- Separate results from different project roots and source paths.
- Detect edits to the root skill or any resolved dependency before returning a warm result.
- Keep cached state private from callers and provide scope-limited cache clearing.
- Preserve current dependency order, token accounting, and recovery paths.

**Non-Goals:**

- Persistent or cross-process caching.
- A general cache policy, eviction, or metrics redesign.
- New CLI flags or changes to skill metadata.

## Decisions

### Cache complete roots under source and resolution identity

Keep completed root graphs in memory. The cache identity includes the absolute project root, resolved root skill path, and dependency-resolution mode. A small lookup index maps project, requested skill ID, and resolution mode to the identity so a warm load does not rescan every skill. `maxTokens` is deliberately not part of the identity: every hit checks the cached graph total against the current request and throws the same explicit budget error as a fresh resolution.

Before reusing an entry, parse each source in the resolved graph and compare its metadata and content snapshot with the saved snapshot. If a source is missing, unreadable, or changed, evict the entry and resolve from the current project. Record unresolved declared dependencies during traversal; such a partial result may retain the existing warning-and-return behavior, but it is never cached. Graph exceptions already occur before completed-root insertion.

This composite result cache keeps warm loads cheaper than rediscovering and parsing every project skill while avoiding a broad parsed-skill cache redesign. Keying by token limit would create redundant entries and still would not handle changed sources. Caching parsed inputs and rebuilding every graph would require a wider loader rewrite than this behavior needs.

### Keep returned graphs caller-owned

Store a deep copy of the completed graph inside the cache and return a fresh graph copy on every cache hit. Copy skill metadata arrays as well as dependency nodes. The first uncached result remains independent because the cache stores its own copy before returning it. This preserves the existing mutable return type without allowing one caller to alter another caller's result.

### Keep cache bypass and clearing explicit

When `cache` is false, skip cache lookup and insertion and resolve all requested sources again. Keep `clearSkillCache()` as the clear-all form, and add an optional scope with `repoRoot` and `skillId` filters. An omitted project root in a scoped clear means the current working directory, so clearing one skill does not remove same-named entries from other projects.

### Use a typed budget error with fixed recovery guidance

Use a dedicated error type with the exact message `Skill exceeds the requested context budget; choose a smaller skill or raise the limit.` for both fresh and cached loads. The terminal command keeps reporting its existing error prefix. GUI injection recognizes this error, prints its user-controlled recovery guidance without skill content, and returns to the existing retry or browsing flow.

## Risks / Trade-offs

- **Warm loads parse each file in the resolved graph to check freshness** → They still avoid project-wide rediscovery and dependency reconstruction; compare warm and uncached source-read work in a focused smoke check.
- **A file can change outside the process between separate requests** → Recheck every graph source synchronously before each cache reuse and evict on read errors or snapshot differences.
- **Missing declared dependencies currently produce a warning and a partial result** → Preserve that API behavior for this focused fix, but do not cache the partial result so a later request retries resolution.

## Migration Plan

No persisted state or metadata migration is needed. Existing callers of `clearSkillCache()` keep clear-all behavior. Add tests for the scoped overload and verify the CLI and GUI continue to use their existing load options and return paths.

## Open Questions

None.
