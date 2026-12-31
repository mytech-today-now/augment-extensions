---
id: add-data-protection-domain-rules
status: active
relatedTasks:
  - bd-h9lx
relatedRules:
  - module-development.md
  - no-em-dash.md
  - character-count-management.md
  - coordination-system.md
affectedFiles:
  - augment-extensions/domain-rules/data-protection/
  - cli/src/commands/__tests__/privacy-domain-rules-module.integration.test.ts
  - scripts/verify-gui-package.cjs
  - README.md
  - modules.md
  - cli/MODULES.md
  - docs/marketing/names.txt
  - .augment/coordination.json
  - .beads/issues.jsonl
  - openspec/changes/add-data-protection-domain-rules/
  - openspec/specs/domain-rules/data-protection/spec.md
  - openspec/specs/terminal-manager/spec.md
dependencies: []
---

# Proposal: Add privacy engineering domain rules

## Why

The repository has language-neutral implementation guidance in `coding-standards/data-protection`, but it does not have a cross-disciplinary module for privacy purpose, data governance, rights workflows, third-party processing, or incident readiness. A separate canonical domain-rules module will address those decisions without duplicating implementation controls or selecting a jurisdiction for consumers.

## What Changes

- Add static `domain-rules/data-protection` content with numbered rules, fictional review examples, synchronized metadata, and dated primary sources.
- Define boundaries with `coding-standards/data-protection`, `domain-rules/security`, and `domain-rules/database`.
- Use the existing `guiAssets` manifest field and generic Augx discovery, detail, browse, link, and unlink flows.
- Update focused tests, installed-package expectations, maintained catalogs, OpenSpec, and coordination records.
- Add no provider integration, dependency, or data-protection-specific GUI branch.

## Capabilities

### New Capabilities

- `domain-rules/data-protection`: Project-agnostic privacy engineering and data-governance guidance for purpose, data flows, minimization, handling, retention, sharing, rights requests, breach readiness, and evidence.

### Modified Capabilities

- `terminal-manager`: Include the new manifest-backed domain-rules module in generic CLI and GUI discovery, static browsing, reversible link workflows, and package verification.

## Impact

The module lives under `augment-extensions/domain-rules/data-protection/`. Integration changes affect the focused module integration test, the installed GUI package verifier, maintained catalogs, terminal-manager specification, the new module specification, and `.augment/coordination.json`. The separate coding-standards module remains unchanged.
