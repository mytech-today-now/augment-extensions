---
id: add-domain-rules-access-control
status: active
relatedTasks:
  - bd-2ls3
relatedRules:
  - module-development.md
  - no-em-dash.md
  - character-count-management.md
  - coordination-system.md
affectedFiles:
  - augment-extensions/domain-rules/access-control/
  - cli/src/commands/__tests__/domain-rules-access-control.integration.test.ts
  - cli/src/utils/extensions-config.ts
  - cli/src/utils/__tests__/extensions-config.test.ts
  - scripts/verify-gui-package.cjs
  - README.md
  - modules.md
  - cli/MODULES.md
  - .gitattributes
  - .augment/coordination.json
  - .beads/issues.jsonl
  - openspec/changes/archive/2026-12-31-add-domain-rules-access-control/
  - openspec/specs/domain-rules/access-control/spec.md
  - openspec/specs/terminal-manager/spec.md
dependencies: []
---

# Proposal

## Why

Teams need focused, project-agnostic guidance for authorization architecture, threat analysis, zero-trust access, sessions, and tokens. Existing broad security and platform modules cover adjacent concerns, while implementation-focused authorization coding standards are handled separately. This change defines the domain-level design and operational boundary.

## What Changes

- Add `domain-rules/access-control` with six numbered rules, static examples, references, metadata, and a complete file inventory.
- Cover policy models, authorization threat modeling, zero-trust patterns, session lifecycle and context binding, token validation and sender-constrained binding, enforcement, tests, and operations.
- Integrate through existing manifest-driven search, details, static browsing, link, and unlink behavior without a module-specific GUI branch.
- Add focused source and installed-package GUI coverage, update catalogs and coordination records, and document the capability in OpenSpec.
- Retry transient Windows rename contention in the existing atomic linked-module configuration writer while preserving its fail-closed behavior.

## Capabilities

### New Capabilities

- `domain-rules/access-control`: Cross-language authorization design, threat modeling, session and token security, enforcement, and operational guidance.

### Modified Capabilities

- `terminal-manager`: Specify unique discovery and focused search, static asset browsing, safe link and unlink behavior, and installed-package availability for the new module.

## Impact

The change adds static guidance under `augment-extensions/domain-rules/access-control`, a focused integration test, packaged-consumer verifier coverage, and module catalog, OpenSpec, line-ending, and coordination updates. Windows package verification also exposed a transient `EPERM` on atomic config replacement, so the shared writer gains a bounded retry and regression coverage. The change relies on generic manifest discovery and GUI workflows and adds no runtime authorization engine, identity provider, external service, or dependency.
