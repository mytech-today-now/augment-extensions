# Bound archive restore resource use

## Why

Archive restoration currently buffers each expanded file before writing it and writes accepted entries directly into the destination. An archive with many entries or large expanded output can use excessive memory or disk space, and a later rejection can leave a mixed destination.

## What Changes

Stream archive input and expanded entry output through documented default budgets for archive bytes, entry count, per-file expanded bytes, aggregate expanded bytes, and declared compression ratio. Treat ZIP size metadata as an early rejection hint only. Enforce expanded-byte budgets against the bytes produced by the inflater.

Validate entry paths, archive path conflicts, destination conflicts, and symlink ancestors before committing. Write into a uniquely owned staging directory beside the destination, then commit a preflighted plan with backups and rollback for failed writes. Keep the input archive and lifecycle receipts unchanged. Allow explicit budget overrides only within hard ceilings.

## Scope

- Preserve ordinary project archive restores, traversal protections, symlink protections, and `force` overwrite behavior.
- Reject resource-limit violations with `Archive exceeds safe restore limits; existing files were preserved.`
- Keep output bounded by the actual streamed data even when ZIP size headers are missing or misleading.
- Do not claim resistance to every decompression bomb or guarantee space availability on a destination volume.
- Do not delete retained archives or alter lifecycle receipts.

## Tracking

- Beads: `bd-jj5h`
- Source review: `ai-prompts/pre-mortem-2026-11-29-11-46-34.html`, Issue 04
