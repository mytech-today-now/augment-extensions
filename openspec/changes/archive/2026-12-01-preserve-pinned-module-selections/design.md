# Design

## Context

`augx update` loads `.augment/extensions.json`, compares each linked version with the local module source, mutates matching records in memory, and currently writes the manifest even when no record changed. `pinnedAt` is the persisted marker written by explicit version-selection commands.

## Goals / Non-Goals

**Goals:**

- Treat a valid `pinnedAt` marker as a hard stop for routine bulk and targeted updates.
- Preserve manifest order and all metadata on skipped records.
- Prevent malformed records or failed writes from producing partial or falsely reported updates.
- Keep no-op runs byte-stable and distinguish skipped pins in command output.

**Non-Goals:**

- Add an update override or change the explicit `use --version --pin` workflow.
- Change the separate `upgrade` command, mirror generation, exports, or GUI behavior.
- Migrate or normalize existing pin records.

## Decisions

1. **Use `pinnedAt` as the existing pin contract.** Validate the marker when present, then skip that record before looking up its source module. This means a pin remains protected even when its selected historical source version is unavailable locally. An alias resolves to the canonical module ID before selecting the linked record.

2. **Validate the complete module list before processing updates.** Require an array of object records with nonempty names and valid semantic versions; reject malformed pin markers and duplicate canonical names. A malformed record aborts before any manifest write.

3. **Stage one manifest replacement only when an eligible module changes.** Keep the original manifest in place while writing the serialized result to a temporary file in the same directory, then rename the staged file over it. A failed stage or rename leaves the original manifest available for recovery. No-op runs do not write.

4. **Defer update-success output until persistence succeeds.** Collect changed records, persist once, then print their success lines and the summary. Skip, unchanged, and source-error outcomes remain distinct; the skipped-pin explanation is exactly `Skipped pinned module; use an explicit version-selection command to change it.`

5. **Keep pin changes explicit.** `UpdateOptions` gains no pin override. The existing `augx pin <module> <version>` and `augx use <module> --version <version> --pin` commands remain deliberate version-selection paths.

## Risks / Trade-offs

- Same-directory rename behavior must work on supported Windows filesystems. Focused persistence-failure tests will verify that the original manifest remains unchanged when staging or replacement fails.
- Validating semantic versions may expose previously malformed manifest entries as errors. This is intentional because comparing or rewriting those entries could silently select the wrong module.

## Migration Plan

No migration is required. Existing pin markers remain unchanged; an unavailable pinned version is reported as skipped until the user selects an available version explicitly.
