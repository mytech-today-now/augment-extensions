# Proposal

## Why

Command help discovery currently retains every byte written by each external tool until it exits or the five-second timeout fires. A noisy or broken tool can therefore consume excessive memory during initialization, and an incomplete probe can be written as if it were valid help.

## What Changes

- Bound combined stdout and stderr retention for help probes to a documented default of 256 KiB per process, with a per-call override.
- Terminate a direct child with bounded escalation when the output limit or timeout is reached, and settle capture only once.
- Treat overflow and timeout as failed help extraction. Preserve any existing `COMMAND_HELP.md` and show a bounded user-facing message.
- Keep cross-platform command-wrapper handling, literal argv, hidden Windows process windows, and complete exit metadata for successful captures.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `cli-runtime`: bound command-help capture and prevent incomplete output from replacing generated help.

## Impact

The change affects `cli/src/utils/process.ts`, `cli/src/utils/extractCommandHelp.ts`, and the `augx init` help warning in `cli/src/commands/init.ts`. Focused unit and synthetic-child integration coverage will exercise output limits, timeouts, spawn failures, and generated-file preservation. No dependencies or MCP budgets change.
