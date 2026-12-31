---
id: add-data-protection-workflow
status: active
relatedTasks:
  - bd-v5um
relatedRules:
  - module-development.md
  - character-count-management.md
  - no-em-dash.md
  - coordination-system.md
affectedFiles:
  - augment-extensions/workflows/data-protection/
  - cli/src/commands/__tests__/data-protection-workflow-module.integration.test.ts
  - scripts/verify-gui-package.cjs
  - README.md
  - modules.md
  - cli/MODULES.md
  - docs/marketing/names.txt
  - .augment/coordination.json
  - .beads/issues.jsonl
  - openspec/changes/archive/2026-12-31-add-data-protection-workflow/
  - openspec/specs/workflows/data-protection/spec.md
  - openspec/specs/terminal-manager/spec.md
dependencies: []
---

# Proposal: Add Data Protection Lifecycle Workflow

## Why

The repository has implementation-level data-protection coding standards and a separate privacy engineering domain module, but no concise lifecycle workflow that coordinates ownership, classification, minimization, safeguards, evidence, and a suspected data leak. Teams need a project-agnostic process that delegates decisions to their approved policies and authorized roles.

## What Changes

- Add a static workflow module with an index, focused lifecycle rules, a review worksheet, and a fully fabricated end-to-end leak scenario.
- Define boundaries with `coding-standards/data-protection`, `domain-rules/data-protection`, and `workflows/incident-response`.
- Use the existing `guiAssets` manifest field and generic Augx discovery, detail, browse, link, and unlink flows.
- Update focused tests, installed-package expectations, maintained catalogs, OpenSpec, and coordination records.
- Add no provider integration, dependency, legal interpretation, control enforcement, or data-protection-specific GUI branch.

## Capabilities

### New Capabilities

- `workflows/data-protection`: Project-agnostic workflow for approved classification, ownership, data flows, minimization, control selection, evidence-based verification, and suspected data-leak response.

### Modified Capabilities

- `terminal-manager`: Include the new manifest-backed workflow in generic CLI and GUI discovery, static browsing, reversible link workflows, and package verification.

## Impact

The module lives under `augment-extensions/workflows/data-protection/`. Integration changes affect the focused module integration test, installed GUI package verifier, maintained catalogs, terminal-manager specification, the new module specification, and `.augment/coordination.json`. Existing coding standards, privacy engineering rules, and incident response guidance remain unchanged.
