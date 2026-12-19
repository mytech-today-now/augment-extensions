# Proposal

## Why

Lifecycle repair currently forces a retained ai-prompts archive over matching files, so newer prompt edits can be lost without a durable pre-restore copy. Prompt restoration needs a visible conflict decision and a verified recovery archive before replacing current content.

## What Changes

- Inventory destination conflicts and include their paths in lifecycle repair dry-run output.
- Require interactive confirmation for conflicting replacements, or explicit `--force` when no interactive prompt is available.
- Create and checksum a timestamped pre-restore ai-prompts archive before replacing existing files.
- Preserve destination files that are not present in the selected archive and retain all existing ZIP validation and rollback safeguards.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `lifecycle-archive`: Define safe conflict reporting and recoverable restoration of retained ai-prompts archives.

## Impact

The lifecycle repair command, ai-prompts archive restoration utility, ZIP extraction planning, focused lifecycle and ZIP tests, and the lifecycle-archive OpenSpec requirement are affected. No dependencies or lifecycle backup candidate paths change.
