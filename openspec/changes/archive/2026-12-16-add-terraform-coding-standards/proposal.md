# Proposal

## Why

Terraform and HCL guidance is currently incidental to provider modules, while projects need a reusable standard for configuration, providers, state, safe change review, and testing across providers. A standalone module makes those practices discoverable without prescribing a cloud, backend, Terraform version, or delivery platform.

## What Changes

- Add a complete provider-neutral Terraform and HCL coding-standards module with synchronized metadata, reviewed HashiCorp references, and static examples.
- Extend automatic context selection to recognize Terraform requests and exact Terraform source and variable-file suffixes without treating ordinary JSON as Terraform.
- Add source and installed-package behavior coverage for CLI discovery, generic GUI browsing and link management, catalogs, and context selection.
- Update maintained inventories, package verification expectations, OpenSpec specifications, and coordination tracking.
- Keep the existing manifest-driven GUI implementation unchanged unless behavioral tests identify a missing generic capability.

## Capabilities

### New Capabilities

- coding-standards/terraform: Canonical, project-agnostic Terraform and HCL guidance and static examples.

### Modified Capabilities

- automatic-module-context: Recognize Terraform and exact Terraform file suffixes when the canonical module is linked.

## Impact

The change adds the module under augment-extensions/coding-standards/terraform and updates context-refresh selection, focused integration tests, the installed GUI package verifier, curated and generated catalogs, README inventories, OpenSpec specifications, .gitattributes, and .augment/coordination.json. The root package already includes augment-extensions, so no package allowlist or dependency change is needed. No Terraform command, provider, credential, backend, or cloud service is required for this implementation.
