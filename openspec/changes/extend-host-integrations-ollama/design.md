# Design

## Context

The current exporter has pure target adapters, a single preflight and write pipeline, and four mirror adapters. Live context refresh has separate host registries and ownership receipts. The terminal manager discovers modules from manifests but has no integration catalog. See the proposal and capability deltas for the externally visible contract.

## Goals / Non-Goals

**Goals:**

- Make the thirteen requested product identities and verified capabilities available from one typed registry.
- Reuse the existing export pipeline for instructions and skills.
- Preserve non-Augx content in a shared `AGENTS.md` through an owned block with drift detection.
- Use the existing context refresh engine for Droid and preserve its host settings.
- Make GUI export review explicit and default-no.

**Non-Goals:**

- Implement an Augx model client, Ollama model selector, model puller, hosted-provider fallback, or host-provider configuration writer.
- Treat native host hooks, MCP support, or skills as Augx support until Augx implements that adapter.
- Change global host configuration or install any host application.
- Expand per-module mirror support beyond the existing four adapters.

## Decisions

### Keep host facts separate from export adapters

Add a canonical product registry for product identity, native surfaces, Ollama evidence, and Augx feature mappings. Keep `MirrorTool` closed over the four existing mirror destinations. Add a separate export target union for `agents-md`, `agents-skills`, and `claude-skills` so exports do not accidentally become mirror targets.

Alternative considered: expand the mirror enum to all products. Rejected because most products consume shared files or have no per-module mirror contract.

### Add static guidance in host-native files

Use one marked Augx block in project `AGENTS.md`, one generated project Agent Skill under `.agents/skills/augx-guidance/`, and one Claude Code skill under `.claude/skills/augx-guidance/`. Render linked rules through the existing resolver and exporter. New files use the existing source hash and drift rules. The `AGENTS.md` adapter merges only its marker-delimited block and preserves all bytes outside it.

Alternative considered: generate separate full copies for every product. Rejected because the named products share official conventions and duplicate files would drift.

### Keep model access host-owned

Registry entries record native Ollama or OpenAI-compatible endpoint support and source links. CLI discovery and export never make network requests. The host remains responsible for selecting a model and any required context size or tool-call compatibility.

Alternative considered: add an Augx Ollama model browser or configuration writer. Rejected because Augx currently makes no inference calls, and host model settings differ in format and scope.

### Add Droid through the shared live refresh engine

Use Droid's project `.factory/settings.json` hook configuration and its `UserPromptSubmit` and matching `SessionStart` lifecycle. Reuse prompt selection, size budgets, session selection persistence, ownership receipts, and safe output formatting. Do not advertise live refresh for other hosts merely because their own plugin or shell-hook APIs can modify context.

Alternative considered: create per-host plugins for OpenClaw and Hermes or global shell-hook setup for Hermes. Deferred because those APIs require host-owned plugin or user-level configuration and are not a project-scoped Augx adapter. The registry documents the host capability and the current Augx limitation.

### Make GUI changes reviewable

Use the selected host registry entry to show applicable export and context actions. Run the CLI exporter in complete-content preview mode, print the selected project and target paths, and require a default-no confirmation before calling the same writer. Context setup previews show the project settings path and exact Augx-owned hook entries before a default-no confirmation. CLI context setup and disable are preview-only unless `--yes` is supplied.

Alternative considered: duplicate export or context writing logic in the GUI. Rejected because CLI and GUI would diverge on drift, ownership, and failure handling.

## Risks / Trade-offs

- [Agent Skills are loaded on demand and may not apply to every task] → Describe them as optional static skills and retain always-on instruction exports.
- [Host docs and provider behavior can change] → Store source links and a checked date, and classify unsupported or unclear paths as unverified.
- [Droid releases can change hook schemas] → Keep the adapter isolated, use typed event output tests, and reject malformed settings before writing.
- [AGENTS.md is user-managed] → Place Augx content between unique markers, preserve surrounding bytes, and refuse malformed or edited managed content without force.

## Migration Plan

No migration is required. Existing four export and mirror targets retain their IDs and behavior. New targets are explicit and can be previewed before writing. Droid refresh remains opt-in and can be disabled through the existing ownership-aware command.

## Open Questions

None. Product-specific paths and provider support are recorded in the source-backed matrix.
