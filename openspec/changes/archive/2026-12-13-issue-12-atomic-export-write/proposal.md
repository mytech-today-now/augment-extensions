# Proposal

## Why

`augx export` writes generated guidance directly to its final path, so a write or disk failure after truncation can leave the previous file empty or partial. Staging and atomically replacing each output keeps existing guidance intact whenever a write cannot complete.

## What Changes

- Write LF-normalized output to a unique same-directory temporary file, flush and close it, then atomically replace the destination.
- On staging or replacement failure, preserve the destination's prior bytes, clean up the temporary file, stop later writes, and report the failed path with safe recovery guidance.
- Keep export content, banners, deterministic bytes, no-op behavior, preflight drift checks, `--force`, and custom output paths unchanged.
- Add isolated temp-write and replacement failure regressions plus successful LF output coverage.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `cross-platform/export-write-safety`: A failed target write leaves the prior destination unchanged and removes its staged file while retaining accurate multi-target progress reporting.

## Impact

The change affects `cli/src/commands/export.ts`, a shared atomic file helper extracted from coordination manifest persistence, and focused Vitest coverage. It adds no dependency and does not change generated content or CLI syntax. Related Beads issue: `bd-m9fh`.
