---
id: add-nodejs-coding-standards
status: active
relatedTasks:
  - bd-lvjw
relatedRules:
  - module-development.md
affectedFiles:
  - .augment/coordination.json
  - .beads/issues.jsonl
  - README.md
  - ai-prompts/nodejs.md
  - augment-extensions/coding-standards/nodejs/**
  - cli/MODULES.md
  - cli/src/commands/__tests__/nodejs-module.integration.test.ts
  - modules.md
  - openspec/changes/add-nodejs-coding-standards/**
  - openspec/specs/coding-standards/README.md
  - openspec/specs/coding-standards/nodejs/spec.md
  - openspec/specs/terminal-manager/spec.md
  - scripts/verify-gui-package.cjs
---

# Proposal

## Why

Node.js runtime and server-side practices need a focused, independently discoverable home separate from browser JavaScript, TypeScript type guidance, test-runner guidance, and framework-specific rules. The existing manifest-driven module manager can expose this guidance without a Node-specific GUI registry.

## What Changes

- Add `coding-standards/nodejs` with synchronized manifests, runtime compatibility guidance, focused rules, official Node.js references, and safe static examples.
- Cover package formats and exports, asynchronous control flow, process and error lifecycle, configuration, filesystem and stream handling, subprocess boundaries, security, tests, diagnostics, and measured performance.
- Reuse the existing manifest-driven CLI and GUI for discovery, search, details, static browsing, linking, and unlinking.
- Add focused module and GUI lifecycle coverage, installed-package checks, and updates to maintained catalogs and documentation indexes.
- Keep the consuming project's Node.js baseline authoritative. Do not change the root package version or add dependencies.

## Capabilities

### New Capabilities

- `coding-standards/nodejs`: Project-agnostic Node.js runtime and server-side development guidance, compatibility boundaries, official sources, and static examples.

### Modified Capabilities

- `terminal-manager`: Ensure the Node.js module is discoverable through the existing coding-standards category and module management flow.

## Impact

Adds module assets under `augment-extensions/coding-standards/nodejs/`, a focused CLI integration test, installed-package verifier assertions, catalog and documentation updates, OpenSpec records, and the requested post-processed prompt at `ai-prompts/nodejs.md`. The module uses the current discovery and GUI paths and adds no runtime dependency or automatic source-context mapping.

Tracked by Beads task `bd-lvjw`.
