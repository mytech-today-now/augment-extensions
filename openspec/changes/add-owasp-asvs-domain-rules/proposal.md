# Proposal

## Why

The existing general security module offers broad security advice, but it does not provide a focused, version-pinned workflow for reviewing an application against ASVS. Teams need a practical way to define review scope, select applicable expectations, map evidence, and report unknowns without turning a checklist into a compliance claim.

## What Changes

- Add `domain-rules/owasp-asvs` with original, project-agnostic review guidance, a verified ASVS release and chapter map, and synthetic worksheets.
- Reuse the generic manifest-based CLI and GUI for search, details, static browsing, and reversible linking.
- Add focused module, CLI, GUI, catalog, and installed-package coverage; update the maintained module references and generated CLI catalog.
- Add a durable capability specification and document the existing generic terminal-manager behavior for this module.

## Capabilities

### New Capabilities

- `domain-rules/owasp-asvs`: Evidence-based application security reviews using version-qualified ASVS guidance, scoped applicability, explicit evidence states, and actionable findings.

### Modified Capabilities

- `terminal-manager`: Require generic discovery, static asset browsing, and reversible linking for the new ASVS module, including installed-package coverage.

## Impact

The module adds static files under `augment-extensions/domain-rules/owasp-asvs/`. Focused changes affect its integration test, the existing package GUI verifier, the generated `cli/MODULES.md`, maintained `modules.md` and root `README.md`, and repository coordination records. No CLI source behavior, dependency, or provider integration is planned because discovery and GUI browsing already use module manifests and declared assets.
