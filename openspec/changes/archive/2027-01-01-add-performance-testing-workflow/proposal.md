# Proposal

## Why

Teams need a repeatable way to plan load, stress, and soak tests, decide what their results mean, and compare a candidate with a valid baseline. Ambiguous thresholds or unsafe run conditions can turn missing evidence into a false pass or affect production and shared services.

## What Changes

- Add an optional, static `workflows/performance-testing` module with rules for authorization, reproducible scenarios, project-owned criteria, safe execution, regression comparison, and evidence records.
- Add a clearly synthetic decision record covering normal-load acceptance, stress capacity discovery, and pass, fail, inconclusive, and not-run dispositions.
- Include the module in the curated and generated catalogs, source GUI integration coverage, and installed-package verification.
- Keep discovery manifest-driven. Do not add a runner, service, CI integration, external provider, dependency, or performance-specific GUI branch.

## Capabilities

### New Capabilities

- `workflows/performance-testing`: Project-agnostic static guidance for safe load, stress, and soak testing with measurable project-owned criteria and evidence-based regression decisions.

### Modified Capabilities

None.

## Impact

The change adds files under `augment-extensions/workflows/performance-testing/` and updates the repository's module catalogs, source integration tests, packaged GUI verifier, OpenSpec specifications, coordination records, and module-scoped line-ending attributes. It does not change CLI APIs, GUI behavior, dependencies, or the consuming project's test infrastructure.
