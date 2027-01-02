---
id: add-compliance-evidence-workflow
status: active
relatedTasks:
  - bd-dbxh
relatedRules:
  - module-development.md
  - character-count-management.md
  - no-em-dash.md
  - coordination-system.md
affectedFiles:
  - .augment/coordination.json
  - .beads/issues.jsonl
  - README.md
  - augment-extensions/workflows/compliance-evidence/
  - cli/src/commands/__tests__/compliance-evidence-workflow-module.integration.test.ts
  - cli/MODULES.md
  - modules.md
  - scripts/verify-gui-package.cjs
  - openspec/changes/add-compliance-evidence-workflow/.openspec.yaml
  - openspec/changes/add-compliance-evidence-workflow/design.md
  - openspec/changes/add-compliance-evidence-workflow/proposal.md
  - openspec/changes/add-compliance-evidence-workflow/specs/workflows/compliance-evidence/spec.md
  - openspec/changes/add-compliance-evidence-workflow/tasks.md
  - openspec/specs/workflows/compliance-evidence/spec.md
---

# Proposal

## Why

Teams need a repeatable way to plan, collect, review, protect, and report security-control evidence without treating an evidence item as proof of control effectiveness. A project-agnostic workflow can help preserve scope, provenance, limitations, and follow-up while leaving authority and obligations with the consuming organization.

## What Changes

- Add a static workflow module for evidence planning, collection, review, safe handling, gap management, reassessment, and audit handoff.
- Include a reusable planning template and an unmistakably synthetic example with no real records, approvals, or control results.
- Declare all module files and readable GUI assets in the manifest and use the existing generic CLI and GUI flows.
- Add focused source and installed-package coverage, update module catalogs and repository coordination, and add a capability specification.
- Keep frameworks, scope decisions, approval roles, evidence retention, due points, and legal interpretation under local authority. Add no provider integration, evidence collection runtime, or module-specific GUI behavior.

## Capabilities

### New Capabilities

- `workflows/compliance-evidence`: Static guidance for organizing security-control evidence and communicating its scope, provenance, quality, handling, uncertainty, gaps, and follow-up.

### Modified Capabilities

None. The existing `terminal-manager` specification already requires generic discovery, static browsing, search, and reversible linking for valid module manifests.

## Impact

- New documentation under `augment-extensions/workflows/compliance-evidence/`.
- Focused source integration coverage and installed-package GUI verification for the new manifest.
- Maintained and generated module catalogs, OpenSpec records, Beads tracking, and `.augment/coordination.json`.
- No CLI runtime changes or new dependencies.
