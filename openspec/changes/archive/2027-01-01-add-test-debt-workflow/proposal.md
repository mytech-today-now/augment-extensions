# Proposal

## Why

Teams need a lightweight way to find and prioritize test maintenance problems using evidence, then reduce them without trading away useful confidence. Existing test workflows address portfolio choices, case design, review, intermittent failures, performance scenarios, and test data; this module connects those concerns into a maintained debt backlog and improvement cycle.

## What Changes

- Add static, project-agnostic guidance for identifying, recording, classifying, prioritizing, reducing, verifying, and revisiting test debt.
- Cover missing protection, brittle or weak tests, observed flaky behavior, slow feedback, and other evidence-backed maintenance gaps without imposing universal scores or thresholds.
- Provide an adaptable record template and synthetic examples.
- Use manifest-driven module discovery, search, display, GUI browsing, linking, and package inclusion already supported by Augx.
- Add focused source and installed-package coverage, update maintained catalogs and coordination records, and archive this change after verification.
- Add no test runner, scanner, CI integration, policy enforcement, dependency, or module-specific GUI behavior.

## Capabilities

### New Capabilities

- `workflows/test-debt`: Static guidance for maintaining an evidence-backed test-debt backlog and reducing it through bounded, verified changes.

### Modified Capabilities

None. Existing test strategy, generation, review, flaky-test, and generic module discovery behavior remain unchanged.

## Impact

The change adds Markdown guidance under `augment-extensions/workflows/test-debt/`, focused source integration coverage, an installed-package verifier path, catalog entries, an OpenSpec capability, and coordination records. It uses existing Augx module discovery and GUI behavior and adds no runtime dependency.
