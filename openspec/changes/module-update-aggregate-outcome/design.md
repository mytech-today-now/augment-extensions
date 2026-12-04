# Design

## Context

See `proposal.md` and the aggregate-outcome requirement in `specs/automatic-module-context/spec.md`. Module update results are currently staged by mutating parsed manifest records, then saved atomically.

## Goals / Non-Goals

**Goals:** Keep per-module source checks independent, preserve eligible successful updates, and make the returned records, terminal summary, persisted manifest, and process status agree.

**Non-Goals:** Retry automatically, fetch missing sources, change pin eligibility, or update the global CLI for a modules-only request.

## Decisions

- Stage changed module records separately from the parsed manifest. Build the candidate manifest from those staged records and write it once, so a failed save cannot be represented as a committed success.
- Return typed outcome arrays for persisted updates, unchanged records, skipped pins, and failures. Derive text counters from those arrays; set `process.exitCode` in the command layer when failures remain and keep per-module evaluation free of process termination.
- Give module failures stable reason codes. Classify source absence, unreadable files, invalid JSON or versions, unexpected module evaluation, and manifest save failures without displaying raw parser messages.
- Keep the caller's working directory and module selection. Print a targeted retry form for failed module names and leave recovery to the caller.

## Risks / Trade-offs

- The returned type becomes part of the command module's useful API for tests and other in-process callers. Keep records limited to names, versions, outcome status, and safe reason codes.
- A nonzero process status after safe partial persistence requires automation to inspect the summary before deciding whether to retry. The per-module filter keeps that retry narrow.

## Migration Plan

No persisted schema change is needed. Existing manifests remain readable; only the result and terminal reporting contract changes.
