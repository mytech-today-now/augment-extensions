# Proposal

## Why

Agents need a practical way to turn acceptance criteria and material risks into observable tests before writing them, then generate unit, integration, and property-based cases with clear expected results. Existing Test Strategy guidance selects a project testing portfolio; this workflow connects requirements to concrete test scenarios and coverage evidence. A separate Test Review workflow is being planned for assessing specific tests.

## What Changes

- Add a static, project-agnostic \`workflows/test-generation\` module with an ordered workflow, focused rules, and a fictional coverage-matrix example.
- Guide agents to define measurable coverage goals before implementation, select the least costly test level that proves each behavior, and use property-based tests when meaningful invariants support broad input exploration.
- Cover safe fixtures, determinism, review, execution evidence, coverage metrics, and honest reporting of skipped or unverified work.
- Integrate through existing manifest discovery, CLI and GUI workflows, catalogs, focused source tests, and installed-package verification.
- Add a capability spec, Beads task, and coordination records. Do not add runtime test generation, a runner, dependencies, enforcement, or module-specific GUI behavior.

## Capabilities

### New Capabilities

- \`workflows/test-generation\`: Static guidance for planning and generating traceable unit, integration, and property-based tests from requirements and risks.

### Modified Capabilities

None.

## Impact

The change adds guidance and metadata under \`augment-extensions/workflows/test-generation/\`, one focused CLI integration test, installed-package verifier assertions, maintained catalog entries, one OpenSpec capability, a Beads issue, and coordination entries. It uses existing manifest-driven discovery, search, display, GUI asset browsing, and link lifecycle. It does not change production CLI behavior, add dependencies, run tests in consuming projects, or prescribe project policy.
