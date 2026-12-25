# Proposal

## Why

The existing Ruby standards module intentionally covers Ruby language work and excludes Rails application guidance. Rails projects therefore need a separate, project-agnostic module that gives agents framework-specific direction without changing the Ruby module's scope.

## What Changes

- Add the canonical `coding-standards/rails` module with documented Rails rules, static examples, official references, and synchronized metadata.
- Add a Rails capability specification and update the terminal-manager inventory requirement for the additional canonical module.
- Add focused CLI, GUI, regression, and installed-package coverage for discovery, browsing, and reversible linking.
- Update maintained module catalogs and coordination tracking while keeping generic manifest discovery unchanged.

## Capabilities

### New Capabilities

- `coding-standards/rails`: Project-agnostic Rails application guidance with version-aware examples and static browseable assets.

### Modified Capabilities

- `terminal-manager`: The maintained canonical coding-standards inventory and GUI search, browse, and link behavior include Rails through existing manifest-driven paths.

## Impact

The change adds files under `augment-extensions/coding-standards/rails/`, a scoped OpenSpec capability, and updates the coding-standards index, terminal-manager specification, curated and generated module catalogs, coordination manifest, Ruby regression coverage, and packaged GUI verifier. No CLI runtime dependency or Rails-specific GUI implementation is required if existing discovery and asset browsing work as specified.
