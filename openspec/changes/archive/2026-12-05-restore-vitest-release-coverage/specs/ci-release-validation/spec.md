# Spec Delta

## ADDED Requirements

### Requirement: Use one behavior-tested Vitest coverage inventory

The Vitest coverage configuration and report validator SHALL use the same explicit manifest of behavior-tested CLI and executable workflow sources, separately from Jest coverage.

#### Scenario: Complete declared coverage report
- **WHEN** the coverage gate runs with a supported provider
- **THEN** the report contains the same source paths declared by the shared manifest and measures each against the configured thresholds

### Requirement: Reject incomplete Vitest coverage inventories

The coverage gate SHALL reject reports that omit a declared source or include an undeclared source, and SHALL report coverage as unverified when it cannot validate the manifest.

#### Scenario: Missing or undeclared source
- **WHEN** the coverage report omits a manifest path or includes a path outside the manifest
- **THEN** the gate prints `Coverage gate did not run; release coverage is unverified.` and exits nonzero
