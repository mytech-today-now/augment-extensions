# Proposal

## Why

The repository has dedicated, independently linkable cross-language AWS and Azure platform guidance. Google Cloud has no equivalent module, leaving common identity, resource hierarchy, reliability, data protection, and operations questions scattered across generic modules.

## What Changes

- Add a complete `coding-standards/google-cloud` module with synchronized metadata, six flat rules, current Google Cloud references, and safe static examples.
- Use `Google Cloud Services`, `GCP`, and `GCS` as searchable aliases for the single Google Cloud platform module. Explain that GCS can also mean the Cloud Storage service.
- Extend the existing CLI and GUI integration tests and installed-package verifier without adding a provider-specific menu or discovery registry.
- Update the maintained and generated catalogs, README guidance, OpenSpec index, coordination records, and Beads task.

## Capabilities

### New Capabilities

- `coding-standards/google-cloud`: Independently discoverable, project-agnostic Google Cloud guidance that complements the consuming project's language and framework standards.

## Impact

The module, its integration tests, the installed GUI package verifier, maintained catalogs and README surfaces, OpenSpec records, coordination metadata, and Beads task are affected. Existing manifest discovery, metadata search, CLI commands, GUI browsing, linking, unlinking, package inclusion, and asset containment checks are reused. No cloud credentials, provider tooling, new dependency, package version change, deployment, or live cloud operation is needed.
