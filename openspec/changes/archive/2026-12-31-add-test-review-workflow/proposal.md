# Proposal

## Why

Tests can pass while leaving important requirements uncovered, asserting too little, or depending on unstable setup. Reviewers need a focused, evidence-based workflow for assessing individual tests without confusing a plausible risk with an observed failure or turning static guidance into project policy.

## What Changes

- Add a static, project-agnostic `workflows/test-review` module for reviewing existing or proposed human-written and AI-generated tests.
- Cover review preparation, behavior coverage and assertions, flakiness risks, maintainability, evidence, findings, and follow-up with a synthetic example.
- Integrate through the existing manifest-driven CLI and GUI, focused integration tests, installed-package verification, and maintained catalogs.
- Keep repository requirements, test conventions, severity labels, review disposition, approval authority, privacy rules, and release decisions with the consuming project.

## Capabilities

### New Capabilities

- `workflows/test-review`: Static guidance for assessing the completeness, assertion strength, determinism, readability, isolation, and maintainability of specific tests and reporting evidence-based findings.

### Modified Capabilities

None.

## Impact

The change adds module documentation and metadata, one focused CLI integration test, an installed-package verifier entry, a canonical OpenSpec capability, coordination and Beads records, and maintained README and catalog entries. It uses generic module discovery, search, display, GUI asset browsing, linking, and unlinking. It adds no dependencies, runtime GUI behavior, test execution, enforcement, or consuming-project policy.
