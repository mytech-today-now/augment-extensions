# Proposal

## Why

Projects using Redis need guidance that distinguishes cache behavior from durable application state, and Redis Open Source behavior from version, topology, and product-specific differences. The repository has broad database rules but no dedicated Redis module for its static CLI and GUI workflows.

## What Changes

- Add one project-agnostic `domain-rules/redis` module with source-backed rules, examples, synchronized manifests, version metadata, changelog, and source references.
- Document supported scope and relationships to broad database, security, and software architecture guidance.
- Add focused source and installed-package coverage for discovery, search, details, static asset browsing, and generic link/unlink workflows.
- Update maintained module catalogs, the explicit GUI package verifier, line-ending rules, coordination records, and the relevant OpenSpec capabilities.

## Capabilities

### New Capabilities
- `domain-rules/redis`: Redis Open Source guidance, version and topology boundaries, safe static examples, and complete module metadata.

### Modified Capabilities
- `terminal-manager`: explicitly verify Redis search, asset browsing, and generic link management in the packaged GUI while retaining separation from broad database guidance.

## Impact

Adds module files under `augment-extensions/domain-rules/redis/`, a focused Jest integration test, installed-package assertions in `scripts/verify-gui-package.cjs`, catalog and coordination entries, a module-scoped LF rule, and OpenSpec deltas. It requires no new dependency, server, provider, or Redis connection and does not add Redis-specific CLI or GUI branches.
