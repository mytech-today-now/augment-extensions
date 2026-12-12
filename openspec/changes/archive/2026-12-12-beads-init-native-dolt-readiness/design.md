# Design

## Context

`init.ts` currently writes `.beads/issues.jsonl`, `.beads/config.json`, and `scripts/completed.jsonl` from both explicit Beads init and plain init when Beads artifacts are present. Native Beads owns its embedded Dolt database and refreshes the JSONL compatibility export. See `proposal.md` and `specs/beads-init-readiness/spec.md` for the requested behavior.

## Goals / Non-Goals

**Goals:**

- Verify that the target uses an embedded Dolt backend and that Beads can open its native database.
- Keep the probe read-only, bounded, cross-platform, and free of raw command output in diagnostics.
- Report ready, unavailable, not-ready, and unverifiable states distinctly.
- Preserve the separation between plain Augx init, Beads readiness, and OpenSpec-only init.

**Non-Goals:**

- Initializing, bootstrapping, migrating, repairing, syncing, or exporting a Beads store.
- Rewriting existing compatibility exports or legacy Beads files.
- Changing the existing `augx init openspec` flow.

## Decisions

1. **Use the existing cross-platform command capture utility.** Run `bd --readonly -C <target> context --json` and then `bd --readonly -C <target> info --json`. Require the effective backend to be embedded Dolt and the reported database path to match the effective Beads directory's embedded store. A directory marker alone cannot prove that Beads can open the database. Reuse `captureCommand` so Windows command wrappers and POSIX executables use separate arguments, a fixed timeout, and a small output cap.

2. **Fail closed when readiness cannot be established.** Treat a missing executable separately from an uninitialized/non-native store and from an inconclusive command or response. Do not include raw stderr, JSON, or exception text in user output. Explicit `augx init beads` returns a failing status unless the store is ready. Plain `augx init` reports detected Beads status independently while retaining its Augx setup outcome.

3. **Do not write to Beads from either init path.** Remove the legacy file creator. A ready result may show read-only task commands; an unready result names the native store path and suggests the Beads CLI's project-appropriate init or recovery workflow. No automatic setup or recovery command is invoked.

4. **Use mocked process results in the focused Jest suite and an isolated real store for command-level verification.** Unit tests remain deterministic when `bd` is not installed. A separate disposable embedded-Dolt fixture verifies that the real read-only probe preserves project identity and issue count.

## Risks / Trade-offs

- [Beads CLI JSON fields may change] → Validate only required fields; unknown or malformed responses are reported as unverifiable without changing files.
- [Database open may be slow on some systems] → Keep the timeout bounded and report an inconclusive check with safe next steps.
- [Older or non-native Beads installations cannot pass this readiness contract] → Name the expected embedded Dolt path and direct users to the installed Beads recovery/setup guidance.

## Migration Plan

No data migration is performed. Existing files remain untouched. Users initialize a new project or recover a clone through Beads' own CLI, then rerun `augx init beads` to verify readiness.
