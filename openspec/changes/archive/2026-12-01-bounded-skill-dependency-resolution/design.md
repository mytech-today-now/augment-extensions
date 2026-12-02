# Design

## Context

`loadSkillDynamic` resolves dependencies recursively and writes the requested root to a process-local cache only after its dependencies load. Dependency calls currently disable caching but carry no active path or traversal limit. `injectSkillInGui` calls the loader before printing injection content, while its caller retains the selected skill for another action.

## Goals / Non-Goals

**Goals:**

- Bound recursive dependency work and provide a typed, safe failure for cycles and excessive graphs.
- Preserve dependency order, shared-branch behavior, and token accounting for valid graphs.
- Report injection failures without exposing skill content or stack details and retain the existing retry and browse flow.

**Non-Goals:**

- Change skill metadata or CLI syntax, repair dependency declarations, or execute skill commands.
- Change the separate skill command's established error handling or introduce persistent graph state.

## Decisions

1. **Use private path-local resolution context.** The public loader starts one context for each requested root. Recursive calls carry the current path and a per-call visit count internally. A repeated ID on the active path is a cycle; an ID reached after a prior branch has completed is valid. A global visited set would incorrectly reject diamond graphs.

2. **Set fixed internal bounds of 64 active skill nodes and 256 resolution visits.** Check the active path before descending, then enforce depth and visit limits before reading another skill. Count each resolution attempt, including repeated shared dependencies, so a graph with excessive repeated traversal also has a bound. A typed error distinguishes cycle, depth, and visit-limit failures.

3. **Keep recursive dependencies uncached and cache only completed roots.** This matches current cache behavior and prevents a failed branch from leaving partial results. The error's optional cycle chain is rendered only when every identifier matches a conservative safe skill-ID pattern; long chains are shortened to their first and last identifiers.

4. **Catch injection failures at the GUI boundary.** Build the complete loaded tree and injection text before printing the injection section or prompting for a destination. On a cycle, print the required fixed message and safe chain. On other loading or file errors, print a generic recoverable message without the raw error or stack. Let `skillActionInteractive` continue its existing same-skill retry and browse flow.

5. **Test graph semantics with isolated in-memory filesystem and prompt mocks.** Unit tests cover the graph limits, ordering, cache state, retry, and GUI error/menu flow at simulated 80- and 120-column widths. These are automated mock checks; they do not claim manual TTY or accessibility evidence.

## Risks / Trade-offs

- [Risk] A valid graph larger than the internal limits will be rejected → Use explicit limits with clear recoverable errors and exercise the boundary in tests.
- [Risk] Dependency metadata can contain unsafe identifiers → Include a cycle chain only when all IDs pass the display allowlist; never include raw file contents or stacks.
- [Risk] Shared dependencies continue to be expanded and counted once per branch → Preserve existing injection and token-budget behavior rather than silently changing acyclic output.

## Migration Plan

No data migration is needed. Existing skill files remain unchanged. Reverting the code and tests restores the prior loader behavior.
