# Design

## Context

`watchOpenSpecDirectoryTree` currently enumerates all directories and opens one watcher for each. The initial recursive watcher is still the preferred path. The fallback also refreshes coverage when directories are added or removed. See `proposal.md` and the `coordination-watch` spec for the required behavior.

## Goals / Non-Goals

**Goals:**

- Limit fallback OpenSpec watchers to 512 directories.
- Refuse over-limit trees before opening any OpenSpec fallback watcher.
- Keep complete coverage for trees within the limit and stop cleanly if later growth exceeds it.
- Close every acquired watcher when setup fails.

**Non-Goals:**

- Change recursive watcher detection or Beads synchronization behavior.
- Add a configuration option, dependency, or alternate watch backend.
- Change Markdown event filtering or sync data contracts.

## Decisions

- Use a fixed 512-directory fallback limit. The current repository has 327 OpenSpec directories, so the bound leaves room for normal growth while preventing unbounded watcher allocation.
- Make directory enumeration accept a maximum and stop once it discovers the first directory beyond that limit. Complete this preflight before opening fallback watchers.
- Keep tree refresh transactional with respect to the limit: enumerate first, then adjust watchers. If a later refresh exceeds the limit, close the whole watch session and report the affected OpenSpec path with steps to reduce the tree or use a runtime/platform that supports recursive watching.
- Reuse the existing setup catch and global watcher cleanup for failures while opening the initial fallback set. Runtime limit failures use the same cleanup behavior and stop the session rather than retaining partial coverage.

## Risks / Trade-offs

- A fallback tree with more than 512 directories will not auto-sync. The error reports the path and safe remediation; recursive watching remains available where supported.
- The preflight still reads directory entries, but its pending traversal stops after discovering the 513th directory and opens no fallback watcher before that decision.

## Migration Plan

No migration is required. The limit applies only when recursive watching is unavailable.
