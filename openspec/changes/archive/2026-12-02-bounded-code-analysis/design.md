# Design

## Context

See `proposal.md` for the problem statement. The current command accepts overlapping `--file`, `--dir`, and `--pattern` inputs, and the same path can be selected more than once. Existing analyzers consume file paths, so this change can bound candidate inputs without changing parser interfaces.

## Goals / Non-Goals

**Goals:**

- Keep directory traversal asynchronous and deterministic.
- Bound the distinct selected paths and their aggregate stat-reported size before analysis.
- Preserve explicit file and directory-root selection while making skipped work visible.

**Non-Goals:**

- Add configurable CLI limit flags, caching, workers, or indexing.
- Change parser behavior, analysis types, severity thresholds, or analyzer findings.
- Follow symlink directories or claim a production performance benchmark.

## Decisions

- **Apply exclusions during traversal.** Match directory names before descending and apply wildcard matching before retaining files. This avoids building a repository-wide path list first. A second full-tree walker or post-collection filter would preserve the original cost.
- **Keep fixed defaults of 1,000 files and 10 MiB.** Count distinct resolved paths and use their stat-reported sizes. This provides a small, testable bound without exposing new CLI configuration that could disable it. Stop at the first eligible candidate that exceeds either bound so the retained prefix is deterministic.
- **Treat explicit paths as deliberate scope.** `--file`, a literal file `--pattern`, and an explicitly selected `--dir` root can target an excluded path. Excluded descendants remain pruned. This preserves narrow inspection while keeping broad scans safe.
- **Use partial diagnostics rather than silent omission.** Unreadable incidental subtrees, rejected symlinks, analyzer failures, and exhausted limits set `partial` and add safe warnings. Explicit roots fail with a clear error. JSON progress uses standard error so result JSON remains parseable.
- **Sort names with a stable code-point comparison.** Locale-sensitive sorting could produce different output order across machines. The final resolved paths are sorted with the same comparison.

## Risks / Trade-offs

- [A project with more than 1,000 source files or 10 MiB of source may receive a partial result] → State the exact bounds and provide `--file` and Ctrl+C as narrower or cancellation paths.
- [A file can change after its metadata size is checked] → The byte limit is explicitly defined against stat-reported size; changing path-based analyzers to consume bounded buffers is outside this change.
- [A skipped symlink may point to authored source] → Mark the result partial and do not follow the link.

## Migration Plan

No persisted data or configuration migration is needed. `partial` and `warnings` are additive JSON fields that appear when inputs are skipped. Progress remains visible on standard error for JSON runs, while standard output remains a single JSON document.
