---
id: extend-host-integrations-ollama
status: active
relatedTasks: [bd-fbf1]
relatedRules: [module-development.md, coordination-system.md, no-em-dash.md]
affectedFiles:
  - cli/src/adapters/**
  - cli/src/commands/**
  - cli/src/lib/**
  - cli/src/types/**
  - tests/**
  - docs/host-integrations.md
  - README.md
  - package.json
  - scripts/verify-gui-package.cjs
  - augment-extensions/workflows/cross-platform/**
  - openspec/changes/extend-host-integrations-ollama/**
dependencies: []
---

# Proposal

## Why

Augx currently exports and mirrors static guidance to four tools and refreshes live context for five hosts, while the requested products span CLI agents, desktop shells, an IDE agent, and a generic terminal. Users need a verified inventory and host-native paths that reuse Augx module content without implying that static files are hooks, tools, or model connections.

## What Changes

- Add a typed registry for all thirteen requested products with product category, supported instruction and skill paths, Augx static export, live context, MCP, and Ollama classifications.
- Add `augx integrations` to list and inspect those capabilities in text or JSON.
- Add safe generated exports for `AGENTS.md`, project Agent Skills, and Claude Code project skills while preserving existing exports and refusing drifted generated output.
- Add a GUI integrations screen with read-only capability browsing and previewed, default-no export confirmation.
- Make CLI context setup and disable preview-only by default; require `--yes` to apply after printing the planned Augx-owned hook entries.
- Add project-scoped live context refresh for Factory Droid using its documented user-prompt and session-start hooks.
- Document where Ollama is configured by each host. Augx will not call Ollama, choose or pull a model, change provider settings, or fall back to a hosted provider.
- Add an official-source support matrix checked on 2026-12-30 and deterministic coverage for registry, exports, GUI flows, and Droid context refresh.

## Capabilities

### New Capabilities

- `host-integrations`: Canonical host capability registry, CLI and GUI discovery, native instruction and skill exports, and verified Ollama compatibility reporting.

### Modified Capabilities

- `cross-platform/export-configuration`: Accept additional static instruction and skill export targets while keeping module mirroring limited to its existing mirror adapters.
- `automatic-module-context`: Add Droid as a live context host with project-scoped setup, status, refresh, and safe disable behavior.
- `terminal-manager`: Add an integrations screen and preview-first export actions derived from the shared host registry.

## Impact

Affected code includes the export adapter registry and writer, context host adapters, CLI command parsing, terminal manager, package verification, and focused Jest/Vitest coverage. New repository documentation records official product sources and capability limits. No dependency, global host configuration, provider request, model download, package publication, or version change is planned.
