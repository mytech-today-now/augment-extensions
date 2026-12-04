# Proposal

## Why

Azure has no dedicated, independently linkable cross-language standards module in this repository. Teams need Azure platform guidance that complements their actual language and framework standards without implying that Azure maps to a source extension.

## What Changes

- Add a complete `coding-standards/azure` module with synchronized metadata, focused flat rules, Microsoft Learn references, a changelog, and safe static examples.
- Cover Microsoft Entra identity, Azure RBAC, managed identities, SDK and API reliability, Key Vault, data and network protection, resilience, infrastructure changes, observability, cost, and verification.
- Add manifest-driven CLI, GUI, and installed-package regression coverage without Azure-specific GUI code or live cloud operations.
- Update the maintained coding standards catalog, generated CLI catalog, root README guidance, package verifier, coordination manifest, and Beads task.

## Capabilities

### New Capabilities

- `coding-standards/azure`: Independently discoverable, project-agnostic Azure platform guidance that leaves language, framework, service, and infrastructure-tool choices to the consuming project.

## Impact

The Azure module, module integration tests, installed GUI package verifier, maintained catalog and README surfaces, OpenSpec files, coordination metadata, and Beads task are affected. Generic module discovery already scans manifests, and GUI browsing already exposes static README, rules, and examples. No GUI implementation branch, dependency, language mapping, package version change, Azure tooling, credential, or cloud operation is required.
