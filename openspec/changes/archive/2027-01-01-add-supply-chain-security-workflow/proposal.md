# Proposal

## Why

Teams need a repeatable way to understand what software they build and consume, how it was produced, whether artifacts and records are trusted, and how suppliers affect their risk. A tool-neutral workflow can connect those decisions to evidence, accountable owners, and project-defined release gates.

## What Changes

- Add a static `workflows/supply-chain-security` module covering SBOM lifecycle, build provenance, signing and verification, dependency scanning, vendor risk, and release operations.
- Include an adaptable review record and a clearly labeled synthetic release scenario with a failed verification path.
- Integrate the module through its manifest, existing CLI and generic GUI flows, maintained and generated catalogs, source tests, and installed-package verification.
- Keep tool selection, risk thresholds, release authority, and exceptions under the consuming project's policies. Add no runtime service, provider integration, dependency, or module-specific CLI behavior.

## Capabilities

### New Capabilities

- `workflows/supply-chain-security`: Static, evidence-oriented guidance for managing software composition, build origin, artifact trust, dependencies, suppliers, and release decisions.

### Modified Capabilities

None.

## Impact

The change adds static module files under `augment-extensions/workflows/supply-chain-security/`, one source integration test, a focused installed-package verifier case, the curated root catalog entry, and a regenerated CLI catalog. It also records the capability in OpenSpec, Beads, and the coordination manifest. The package allowlist and generic CLI or GUI implementation already include the required module root and manifest-driven behaviors, so no runtime API or dependency change is expected.
