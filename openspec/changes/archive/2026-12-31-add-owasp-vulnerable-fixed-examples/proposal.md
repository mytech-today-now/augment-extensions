# Proposal

## Why

Developers need compact examples that show how untrusted input crosses interpreter and authorization boundaries, and how a context-appropriate control changes the result. A version-reviewed OWASP mapping makes the examples useful while keeping them distinct from the repository's broader implementation and review guidance.

## What Changes

- Add the static `examples/owasp-vulnerable-fixed` module with side-by-side unsafe and fixed examples for SQL injection, OS command injection, broken object-level access control, and cross-site scripting.
- Explain each trust boundary, mitigation assumptions, safe synthetic verification, and authoritative OWASP sources checked on 2026-12-31.
- Add focused source-tree and installed-package coverage for metadata, file inventory, OWASP topic mapping, CLI discovery, static GUI browsing, and reversible linking.
- Synchronize module documentation, catalogs, package verifier expectations, OpenSpec records, and coordination tracking.
- Keep all examples static. Add no vulnerable service, executable attack fixture, runtime dependency, or module-specific GUI behavior.

## Capabilities

### New Capabilities

- `examples/owasp-vulnerable-fixed`: Static, source-backed vulnerable-to-fixed application security examples with explicit safety boundaries and synthetic verification cases.

### Modified Capabilities

None. The existing terminal-manager specification already covers manifest-driven discovery, search, static asset browsing, and reversible module linking.

## Impact

The change adds Markdown and metadata under `augment-extensions/examples/owasp-vulnerable-fixed`, a focused CLI integration test, installed-package verifier coverage, module documentation and catalog entries, and OpenSpec and coordination records. It uses the existing generic manifest-driven manager and adds no application runtime code, dependency, external service, or GUI special case.
