# Proposal

## Why

Projects need a clear, risk-based way to decide which testing evidence matters for a change and who owns each part of producing and accepting it. Existing quality-gates guidance focuses on configured checks before actions, so a separate workflow can define the testing portfolio and its rationale without duplicating gate policy.

## What Changes

- Add a static, project-agnostic `workflows/test-strategy` module with a README, indexed rules, and fictional examples.
- Define selection across unit, integration, end-to-end, contract, and exploratory testing, including ownership, safe data and environments, and evidence limits.
- Exercise the existing CLI and GUI discovery, search, details, asset browsing, link, and unlink behavior through focused source tests and the installed-package verifier.
- Update the maintained catalogs, OpenSpec capability, Beads task, and coordination manifest without adding GUI runtime special cases.

## Capabilities

### New Capabilities

- `workflows/test-strategy`: Static guidance for selecting and owning a project-specific testing portfolio and reviewing its evidence.

### Modified Capabilities

None.

## Impact

The change adds files under `augment-extensions/workflows/test-strategy/`, a focused CLI integration test, explicit installed-package verification, maintained catalog entries, and an OpenSpec capability. It uses the existing manifest schema, module discovery, GUI asset containment, and link lifecycle. It adds no dependencies and does not change quality-gates behavior or GUI runtime code.
