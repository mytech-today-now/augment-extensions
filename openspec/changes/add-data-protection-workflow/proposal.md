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
  - openspec/specs/workflows/data-protection/spec.md
  - openspec/specs/terminal-manager/spec.md
  - README.md
  - modules.md
  - cli/MODULES.md
  - docs/marketing/names.txt
  - .augment/coordination.json
  - .beads/issues.jsonl
dependencies: []
---

# Proposal: Add a data protection lifecycle workflow

## Why

The repository has implementation-focused data protection standards, broader privacy engineering rules, and a general incident response workflow. Teams still need a concise process that connects an approved purpose and classification decision to data-flow mapping, control choices, evidence review, and a data-specific leak handoff without duplicating those modules.

## What changes

- Add a project-agnostic static workflow module with an index, focused lifecycle rules, a safe worksheet, and a fully synthetic end-to-end scenario.
- Use the organization's approved classification scheme, decision owners, controls, and escalation process. The module will not invent policy, determine legal obligations, or claim to enforce controls.
- Declare all documentation through the existing manifest `files` and `guiAssets` fields and rely on generic CLI and GUI discovery.
- Add focused source and installed-package coverage, update maintained module catalogs, and record the OpenSpec and coordination links.
- Add no GUI special case, module dependency, provider integration, or executable incident tooling.

## Capabilities

### New capabilities

- `workflows/data-protection`: A decision and evidence workflow for data ownership, classification, flows, minimization, control selection, verification, and suspected leak coordination.

### Modified capabilities

- `terminal-manager`: Include the new manifest-backed workflow in generic discovery, search, details, static asset browsing, reversible linking, and packaged-consumer checks.

## Boundaries

The workflow coordinates decisions. `coding-standards/data-protection` remains the implementation reference, `domain-rules/data-protection` remains the broader privacy engineering reference, and `workflows/incident-response` remains the general incident lifecycle. All are optional companions.
