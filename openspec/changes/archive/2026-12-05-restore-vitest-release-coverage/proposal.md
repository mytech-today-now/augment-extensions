# Proposal

## Why

The release workflow's Vitest coverage include patterns measure nearly every CLI and workflow source, including files that the Vitest inventory does not exercise. The tests pass, but the coverage gate correctly fails its configured budgets, so the release validation check cannot pass.

## What Changes

- Define one explicit, behavior-tested CLI and executable workflow source inventory and share it between Vitest and the coverage report validator.
- Require the generated report to contain the complete declared inventory, retain all four configured thresholds, and keep provider and inventory failures fail-closed.
- Extend the disposable coverage rehearsal to prove a missing declared source is rejected.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `ci-release-validation`: add requirements for a single behavior-tested Vitest source inventory and exact report completeness checks.

## Impact

Affected code includes `vitest.config.ts`, the coverage runner and rehearsal under `scripts/`, and the CI release validation specification. No runtime CLI behavior, dependency, or version metadata changes are required.
