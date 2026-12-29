# Proposal

## Why

Teams need a repeatable way to compare prompt, agent-strategy, and rule-set variants without overstating evidence or weakening existing controls. A static workflow module can help teams plan useful evaluations across different risks and budgets while leaving execution and authorization to the consuming project.

## What Changes

- Add project-agnostic experimentation guidance, a module index, and a self-contained illustrative example.
- Integrate the module with manifest-driven discovery, search, show, GUI browsing and linking, catalogs, and packaged-consumer verification.
- Add focused coverage for the module contract and installed package behavior.

## Capabilities

### New Capabilities
- `workflows/experimentation`: Static guidance for planning, running, evaluating, and deciding on prompt, strategy, and rule-set experiments.

### Modified Capabilities

None. Existing CLI and GUI behavior remains manifest-driven and unchanged.

## Impact

Adds Markdown and JSON files under `augment-extensions/workflows/experimentation/`, focused tests, and narrow catalog and package-verifier updates. No runtime, provider integration, telemetry, production exposure, or dependencies are added.
