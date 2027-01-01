# Proposal

## Why

Teams need focused end-to-end evidence for critical browser and API journeys, but broad suites can be expensive, fragile, and difficult to diagnose. This change adds project-agnostic guidance for selecting, isolating, observing, and maintaining those journeys while leaving tools and release policy with each consuming project.

## What Changes

- Add a static `workflows/e2e-orchestration` module with ordered rules for planning, browser flows, API flows, test data and environments, reliability, and CI maintenance.
- Include tool-neutral browser and API scenarios, a planning record, and a fictional flake triage record.
- Integrate through existing manifest-driven CLI, GUI, package, and catalog paths with focused source and installed-consumer coverage.
- Record the capability, Beads task, and affected files in OpenSpec and the coordination manifest.

## Capabilities

### New Capabilities

- `workflows/e2e-orchestration`: Project-agnostic guidance for planning, running, diagnosing, and maintaining isolated end-to-end browser and API test suites.

### Modified Capabilities

None. Existing testing workflows remain complementary and unchanged.

## Impact

The change adds module documentation and metadata, a focused CLI integration test, installed-package assertions, curated and generated catalog entries, a canonical OpenSpec capability, and coordination and Beads records. It uses generic manifest discovery, search, display, GUI browsing, link, and unlink behavior. It adds no runner, dependency, service connection, or consuming-project policy.
