---
id: workflows/mutation-testing
relatedTasks:
  - bd-51ed
relatedRules:
  - module-development.md
  - character-count-management.md
  - no-em-dash.md
  - coordination-system.md
status: archived
affectedFiles:
  - .augment/coordination.json
  - .beads/issues.jsonl
  - .gitattributes
  - augment-extensions/workflows/mutation-testing/README.md
  - augment-extensions/workflows/mutation-testing/examples/README.md
  - augment-extensions/workflows/mutation-testing/examples/run-record-template.md
  - augment-extensions/workflows/mutation-testing/examples/synthetic-run-record.md
  - augment-extensions/workflows/mutation-testing/module.json
  - augment-extensions/workflows/mutation-testing/rules/00-index.md
  - augment-extensions/workflows/mutation-testing/rules/01-question-and-scope.md
  - augment-extensions/workflows/mutation-testing/rules/02-baseline.md
  - augment-extensions/workflows/mutation-testing/rules/03-tool-selection-and-configuration.md
  - augment-extensions/workflows/mutation-testing/rules/04-safe-execution.md
  - augment-extensions/workflows/mutation-testing/rules/05-classify-outcomes.md
  - augment-extensions/workflows/mutation-testing/rules/06-score-and-evidence.md
  - augment-extensions/workflows/mutation-testing/rules/07-investigate-and-improve.md
  - augment-extensions/workflows/mutation-testing/rules/08-report-and-repeat.md
  - cli/MODULES.md
  - cli/src/commands/__tests__/mutation-testing-workflow-module.integration.test.ts
  - modules.md
  - openspec/changes/archive/2026-12-31-add-mutation-testing-workflow/.openspec.yaml
  - openspec/changes/archive/2026-12-31-add-mutation-testing-workflow/design.md
  - openspec/changes/archive/2026-12-31-add-mutation-testing-workflow/proposal.md
  - openspec/changes/archive/2026-12-31-add-mutation-testing-workflow/specs/workflows/mutation-testing/spec.md
  - openspec/changes/archive/2026-12-31-add-mutation-testing-workflow/tasks.md
  - openspec/specs/workflows/mutation-testing/spec.md
  - scripts/verify-gui-package.cjs
---

# Proposal: Add Mutation Testing Workflow

## Why

Teams need a practical way to use mutation testing as scoped evidence about whether selected tests detect representative code changes. The result is easy to overstate when a baseline is unreliable, categories differ by tool, special outcomes disappear from a denominator, or a single score is treated as a universal quality measure.

## What Changes

- Add a static, project-agnostic `workflows/mutation-testing` module covering scope, baseline, tool selection, safe execution, raw outcome classification, score interpretation, survivor investigation, retesting, and reporting.
- Include a synthetic run record with explicit tool-specific score assumptions and a reusable recording template.
- Verify discovery, metadata, catalogs, CLI display, GUI asset browsing, and generic link/unlink behavior through existing manifest-driven paths.
- Preserve consuming-project policy and avoid installing a tool, executing tests, enforcing a gate, or approving a release.

## Capabilities

### New Capabilities

- `workflows/mutation-testing`: Static guidance for planning safe, risk-based mutation assessments and interpreting tool-defined outcomes as limited evidence about a selected test suite.

### Modified Capabilities

None.

## Impact

The change adds the module's README, indexed rules, examples, manifest, one focused CLI and GUI integration test, installed-package verifier coverage, module catalogs, coordination records, Beads task tracking, and this OpenSpec capability. It does not add a mutation runner, dependency, runtime GUI branch, project policy, or test-execution integration.
