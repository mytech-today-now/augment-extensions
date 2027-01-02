---
id: workflows/security-architecture-review
status: active
relatedTasks:
  - bd-cgm3
relatedRules:
  - module-development.md
  - character-count-management.md
  - no-em-dash.md
  - coordination-system.md
affectedFiles:
  - augment-extensions/workflows/security-architecture-review/**
  - cli/src/commands/__tests__/security-architecture-review-module.integration.test.ts
  - scripts/verify-gui-package.cjs
  - README.md
  - modules.md
  - cli/MODULES.md
  - .gitattributes
  - .beads/issues.jsonl
  - .augment/coordination.json
  - openspec/changes/add-security-architecture-review-workflow/**
  - openspec/changes/archive/**/add-security-architecture-review-workflow/**
  - openspec/specs/workflows/security-architecture-review/spec.md
---

# Proposal

## Why

Teams need a repeatable way to review architecture-level security properties across identity, data, trust boundaries, dependencies, and deployment zones. Existing threat modeling and authorization review guidance addresses related work, but does not provide a focused process for evaluating least privilege, defense in depth, and zero trust as architectural principles while recording evidence and uncertainty.

## What Changes

- Add a project-agnostic `workflows/security-architecture-review` module with staged guidance for scope, evidence, architecture mapping, principle assessment, findings, decisions, and follow-up.
- Add synthetic review examples, an adaptable record template, and checked primary references.
- Register the module through its manifest and maintained module catalogs, and add focused source and packaged-consumer integration coverage.
- Keep the existing generic GUI discovery, browsing, linking, and unlinking behavior unchanged.

## Capabilities

### New Capabilities

- `workflows/security-architecture-review`: Evidence-based architecture review guidance for least privilege, defense in depth, zero trust, findings, uncertainty, decisions, and follow-up.

### Modified Capabilities

None.

## Impact

The change adds module documentation and metadata under `augment-extensions/workflows/`, a focused CLI integration test, packaged GUI verification assertions, catalog entries, and coordination records. It adds no dependencies, CLI commands, GUI special cases, consuming-project configuration changes, or live-system access.
