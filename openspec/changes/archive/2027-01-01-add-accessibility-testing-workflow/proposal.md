---
id: workflows/accessibility-testing
status: active
relatedTasks:
  - bd-tr8c
relatedRules:
  - module-development.md
  - character-count-management.md
  - no-em-dash.md
  - coordination-system.md
affectedFiles:
  - augment-extensions/workflows/accessibility-testing/**
  - tests/accessibility-testing-module.test.ts
  - scripts/verify-gui-package.cjs
  - README.md
  - modules.md
  - cli/MODULES.md
  - .gitattributes
  - .beads/issues.jsonl
  - .augment/coordination.json
  - openspec/specs/workflows/accessibility-testing/spec.md
  - openspec/changes/add-accessibility-testing-workflow/**
  - openspec/changes/archive/2027-01-01-add-accessibility-testing-workflow/**
dependencies: []
---

# Proposal

## Why

UI changes can introduce accessibility barriers that ordinary functional checks and automated scanners do not fully reveal. The existing accessibility-design workflow covers discovery and handoff, while teams also need a repeatable, evidence-based way to plan and report testing for the UI behavior they change.

## What Changes

- Add a project-agnostic, static accessibility-testing workflow for agents and teams changing or reviewing user interface behavior.
- Explain how to identify the consuming project's accessibility authority, select checks by affected flow and risk, use existing automated checks, perform applicable manual evaluation, and record results and follow-up.
- Include clearly fictional examples and a reusable evidence record template.
- Add focused manifest, source GUI, catalog, and installed-package coverage for generic discovery, browsing, search, details, linking, and unlinking.
- Keep the existing manifest-driven GUI architecture. Do not add a testing runner, new dependency, enforcement behavior, project default, or WCAG conformance claim.

## Capabilities

### New Capabilities

- workflows/accessibility-testing: Static, project-agnostic guidance for planning and reporting automated and manual accessibility testing for user interface changes.

### Modified Capabilities

None.

## Impact

The change adds a workflow module under augment-extensions/workflows/accessibility-testing/, source integration coverage, a focused installed-package verifier path, catalog entries, and OpenSpec and coordination records. It does not change CLI runtime behavior, GUI APIs, dependencies, or the existing accessibility-design workflow.
