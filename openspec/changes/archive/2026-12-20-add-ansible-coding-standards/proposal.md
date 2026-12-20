# Proposal

## Why

The repository has no standalone Ansible coding-standards module. Ansible automation needs guidance for playbooks, inventories, roles, variable precedence, idempotency, host targeting, secrets, and validation that stays separate from Python, Terraform, cloud, and operating-system standards.

## What Changes

- Add the canonical `coding-standards/ansible` module with synchronized metadata, an exact file inventory, official Ansible references, seven focused rules, and static examples.
- Use existing manifest-based discovery, search, CLI commands, and GUI lifecycle services without adding an Ansible registry or specialized menu.
- Add source integration and installed-package coverage for search separation, static browsing, link and unlink, cancellation, and project-state preservation.
- Update the curated and generated catalogs, explicit package and terminal-manager inventories, OpenSpec records, and coordination tracking.
- Keep the consuming project's supported Ansible Core and Python versions, collections, platforms, inventory, execution environment, security policy, and deployment process authoritative.

## Capabilities

### New Capabilities

- `coding-standards/ansible`: Project-agnostic Ansible automation guidance and static examples.

### Modified Capabilities

- `terminal-manager`: Include the canonical Ansible module in explicit coding-standards inventories and require distinct search plus static asset browsing.

## Impact

The change adds files under `augment-extensions/coding-standards/ansible/` and updates focused integration coverage, the package verifier, maintained catalogs, the terminal-manager inventory, the coding-standards index, Beads, and `.augment/coordination.json`. Existing discovery and GUI services are expected to support the module from its manifest. No Ansible installation, collection, host connection, runtime dependency, global version change, release, or live infrastructure operation is required.
