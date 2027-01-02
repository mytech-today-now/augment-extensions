# Design

## Context

Vitest's file-snapshot update mode can rewrite a complete golden. The four export outputs already match their goldens apart from the `augx-version` value and checkout line endings.

## Goals / Non-Goals

**Goals:** Keep normal snapshot comparisons strict, make `-u` safe for version-only drift, and preserve the existing golden bytes outside the version comment.

**Non-Goals:** Change export output generation, package versioning, or other snapshots.

## Decisions

- In update mode, compare all generated targets against their goldens before writing any file. Normalize line endings and the version comment only for this guard; any other content difference stops the update.
- Replace only the version comment in each eligible golden, preserve its existing line endings, write through a same-directory temporary file, then let Vitest's file-snapshot matcher check the full output.
- Assert each committed golden version matches the root package version in the normal focused suite. Keep a disposable changed-content fixture to verify the updater refuses drift and leaves that fixture unchanged.

Vitest's `-u` mode can rewrite complete file snapshots, so the updater performs a version-comment-only write after the content guard.

## Risks / Trade-offs

- A permission error during a banner write may interrupt the update. The all-target content preflight runs first, and each same-directory rename keeps the original golden intact unless the complete banner-only replacement succeeds; rerun the focused update command after fixing file access.
