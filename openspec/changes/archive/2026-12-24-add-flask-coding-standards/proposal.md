# Proposal

## Why

The repository has a general Python module and a Django framework module, but no standalone Flask guidance. Flask applications need framework-specific advice for factories, contexts, routing, request handling, security boundaries, testing, and WSGI deployment that remains useful without imposing one project layout or optional extension stack.

## What Changes

- Add the canonical `coding-standards/flask` module with synchronized metadata, official dated sources, focused framework rules, and static examples.
- Use existing manifest-driven discovery, CLI search and display, GUI browsing, and scoped link lifecycle. Add no Flask-specific registry or runtime dependency.
- Add source and packaged-consumer coverage for module validation, search separation, static asset browsing, and configuration-preserving link and unlink behavior.
- Update only maintained coding-standards inventories, catalogs, OpenSpec specifications, and coordination records that explicitly enumerate modules.
- Keep the consuming project's Flask and Python versions, architecture, optional extensions, persistence, WSGI server, proxy, and deployment model authoritative.

## Capabilities

### New Capabilities

- `coding-standards/flask`: Independent Flask framework guidance and static examples.

### Modified Capabilities

- `terminal-manager`: Add Flask to the maintained coding-standards inventory and verify canonical search, static browsing, and reversible GUI management.

## Impact

Adds files under `augment-extensions/coding-standards/flask/`, a focused CLI integration test, explicit packaged-GUI assertions, maintained catalog entries, terminal-manager and Flask specification deltas, and coordination tracking. The current loader and GUI are expected to support the manifest without shared production-code changes. No Flask installation, package dependency, consumer application, release version change, or publication is required.
