# Proposal

## Why

The existing broad document-store guidance does not cover MongoDB Server behavior in enough detail for version-aware application and operations work. A project-agnostic MongoDB module will make engine-specific rules and static examples discoverable while keeping product and deployment choices with each consuming project.

## What Changes

- Add the canonical `domain-rules/mongodb` module with current official references, numbered rules, static examples, synchronized metadata, and an exact file inventory and character count.
- Cover BSON and document modeling, validation, queries and aggregation, indexes and plans, atomicity and transactions, concerns and retries, security, drivers and connections, migrations, replication and sharding, backup and recovery, monitoring, and testing.
- State MongoDB Server version scope and distinguish Server behavior from Atlas services and other MongoDB-compatible products.
- Integrate the module with existing manifest-driven CLI and GUI behavior, catalogs, explicit package inventories, coordination tracking, and focused source and installed-package regression checks.

## Capabilities

### New Capabilities

- `domain-rules/mongodb`: version-aware, product-scoped MongoDB guidance and safe static module assets.

### Modified Capabilities

- `terminal-manager`: specify canonical MongoDB discovery, static asset browsing, and generic GUI link and unlink preservation in the installed package.

## Impact

Affected paths include `augment-extensions/domain-rules/mongodb/`, MongoDB module integration tests, `modules.md`, generated `cli/MODULES.md`, the explicit terminal-manager inventory and packaged GUI verifier, OpenSpec specs and change artifacts, and `.augment/coordination.json`. No runtime dependency, database connection, provider operation, or MongoDB-specific GUI code is required.
