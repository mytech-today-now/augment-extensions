# Proposal

## Why

Augx has multi-dialect SQL standards and broad database design guidance, but no focused PostgreSQL module for engine-specific development and operations. A separate module gives PostgreSQL projects practical, version-aware guidance while preserving those existing module boundaries.

## What Changes

- Add the `domain-rules/postgresql` module with PostgreSQL-specific rules, safe static examples, synchronized metadata, and dated official references.
- Add the module to maintained catalogs and explicit installed-package expectations.
- Add focused source and packaged-consumer coverage for discovery, aliases, GUI browsing and linking, metadata, and asset integrity.
- Use existing manifest discovery and generic GUI workflows without adding a PostgreSQL-specific production menu or registry.

## Capabilities

### New Capabilities

- `domain-rules/postgresql`: PostgreSQL-specific project guidance and its static module assets.

### Modified Capabilities

None. Existing terminal-manager behavior already defines manifest-driven discovery, search, static browsing, linking, and packaged availability.

## Impact

Adds module files under `augment-extensions/domain-rules/postgresql/`, updates the curated and generated module catalogs, adds focused CLI and GUI integration coverage, and extends `scripts/verify-gui-package.cjs` for installed-consumer discovery. No runtime dependency, GUI production-code change, database connection, or database administration is required.
