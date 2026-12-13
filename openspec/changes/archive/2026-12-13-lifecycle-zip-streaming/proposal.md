# Proposal

## Why

Lifecycle ZIP creation currently holds every source file, each compressed part, and the final archive in memory together. Large prompt trees can exhaust memory during repair or uninstall, and a failed write can leave an incomplete archive at its final path.

## What Changes

- Stream source files and ZIP records in bounded chunks while calculating CRC32 and the archive SHA-256 incrementally.
- Preflight entry and source-byte limits that match safe lifecycle restore defaults, and enforce the final ZIP byte limit before publishing.
- Write to same-directory staging files, clean them on failure, and atomically replace the archive only after its records and checksum are complete.
- Preserve ZIP compatibility, lifecycle restore behavior, and safe diagnostics that identify the project-visible `ai-prompts` path.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `lifecycle-archive`: lifecycle ZIP creation is streamed, restore-compatible, bounded, and atomically published.

Related Beads issue: `bd-a984` (Issue 15 from `pre-mortem-2026-12-12-00-54-49.html`).

## Impact

The change affects `cli/src/utils/zip-archive.ts`, `cli/src/utils/lifecycle.ts`, lifecycle documentation, and focused ZIP/lifecycle tests. ZIP creation APIs become asynchronous. No dependency is added; archives keep the existing ZIP format and SHA-256 checksum contract.
