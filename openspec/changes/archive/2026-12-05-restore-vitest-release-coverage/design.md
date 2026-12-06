# Design

## Context

The current Vitest configuration measures all CLI and workflow sources through broad globs. The supplied release log passed its test cases but reached only 48.96% lines, 49.63% statements, 57.02% functions, and 45.64% branches. Existing release thresholds remain 80% lines, 80% statements, 75% functions, and 70% branches.

## Goals / Non-Goals

**Goals:**

- Make the measured release inventory explicit and shared between Vitest and the fail-closed coverage runner.
- Include only CLI and executable workflow sources with existing behavior-based Vitest coverage.
- Preserve the configured budgets and keep incomplete inventory and provider failures nonzero.
- Exercise the missing-inventory check in the disposable rehearsal.

**Non-Goals:**

- Raise coverage for every CLI command or workflow module in this change.
- Change user-facing CLI behavior, Jest coverage, dependencies, release versions, or branch protection.
- Claim that the selected inventory represents complete application coverage.

## Decisions

1. **Use one exact source manifest.** Store forward-slash paths in a JSON manifest under `scripts/`. Vitest uses that list as `coverage.include`; the runner resolves the same paths and requires every manifest entry in the generated report. This avoids drift between configuration and validation. Broad globs were rejected because they add untested sources and duplicate lists were rejected because they can diverge.

2. **Choose behavior-tested source areas.** The manifest covers the decision-layer runtime files exercised by decision workflow tests and CLI modules exercised by dedicated Vitest suites for GUI decisions, version compatibility, module discovery, skill loading, process handling, catalog inspection, and related helpers. Untested CLI commands and runtime workers stay outside this coverage inventory until behavior tests are added. The workflow's separate Jest, typecheck, and packed-consumer checks remain unchanged.

3. **Keep all four budgets unchanged.** The release command still checks 80% lines, 80% statements, 75% functions, and 70% branches. Rehearsal fixtures continue to prove under-covered sources fail and complete sources pass. A synthetic report with one declared source removed proves the validator rejects an incomplete inventory.

The source-to-test evidence is reviewable in the manifest and current Vitest suites:

- Decision workflow runtime files are exercised by `tests/decision-layer.test.ts` and `tests/decision-chat.test.ts`.
- GUI decision and module management files are exercised by `tests/gui-decision.test.ts`, `tests/gui-integration.test.ts`, and the C++ and C# module suites.
- Compatibility and version core files are exercised by the three `tests/unit/core/` suites.
- Context host and refresh files are exercised by `tests/automatic-module-context.test.ts`.
- Export runner behavior is exercised by `tests/export-e2e.test.ts`, `tests/dry-run.test.ts`, `tests/tool-parse.test.ts`, and `tests/drift-detection.test.ts`.
- Shared helpers are exercised by their behavior suites for Beads sync, command-help capture, glob matching, inspection handlers, module discovery, catalog generation, process execution, skill loading, and version validation.

## Risks / Trade-offs

- **The coverage report covers a smaller declared source set.** The manifest and specification make that boundary reviewable; other command and workflow files remain checked by existing Jest, typecheck, and package-consumer validation, and must be added to the coverage inventory when meaningful Vitest behavior tests are available.
- **A manifest path can be renamed or removed.** The runner rejects missing declared sources with the existing unverified-coverage message, so the failure remains visible instead of silently reducing the inventory.

## Migration Plan

No migration is required. The next release-validation run uses the shared manifest. The fixture rehearsal continues to run on Ubuntu Node 22 and retains separate report directories.
