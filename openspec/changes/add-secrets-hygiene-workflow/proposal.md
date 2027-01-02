# Proposal

## Why

Teams need an owned process that connects credential inventory and recurring detection to safe exposure response, rotation, removal across copies, and verification. Existing security-review guidance addresses secret checks during software review, while this workflow covers the broader credential lifecycle without imposing a scanner, provider, or organization policy.

## What Changes

- Add a static, project-agnostic `workflows/secrets-hygiene` module with a navigable README, lifecycle rules, and synthetic templates and examples.
- Cover authorized inventory, layered detection and prevention, safe triage, containment and rotation, secret storage and history limits, verification, recurrence prevention, and secret-free records.
- Integrate the module through its manifest and existing discovery, search, display, GUI browsing and linking, and package verification paths.
- Update maintained and generated catalogs, module line-ending guidance, focused integration coverage, and OpenSpec, Beads, and coordination records.
- Keep scanner execution, credential access, revocation, rotation, and policy decisions outside Augx. Add no GUI-specific branch, provider connection, or dependency.

## Capabilities

### New Capabilities

- `workflows/secrets-hygiene`: Static guidance for managing credentials from inventory and recurring detection through exposure response, rotation, removal, verification, and prevention.

### Modified Capabilities

None. Existing generic module discovery and terminal-manager behavior already support manifest-declared workflow assets and reversible linking.

## Impact

The change adds documentation and `module.json` under `augment-extensions/workflows/secrets-hygiene/`. It updates `README.md`, `modules.md`, generated `cli/MODULES.md`, `.gitattributes`, `scripts/verify-gui-package.cjs`, a focused CLI integration test, the new capability spec, Beads, and `.augment/coordination.json`. The CLI and GUI implementation, runtime dependencies, consumer configuration, live repositories, secret stores, and credentials are outside scope.
