# Tasks

## 1. Contain MCP mutation paths

- [x] 1.1 Resolve and validate MCP parent directories with `lstat` and `realpath`, reject escaping links and destination links before mutation, use the canonical config directory through lock/read/save, and verify the focused MCP integration suite passes.
- [x] 1.2 Add isolated regressions for ordinary root overrides, `.augment` and `.augment/mcp` links, destination and dangling links, and Windows junctions; verify rejected writes leave external targets untouched and safe diagnostics identify the affected path.

## 2. Track and verify the change

- [x] 2.1 Link `bd-j0mo`, the `mcp-config-integrity` spec, and affected source/test files in `.augment/coordination.json`; verify the manifest remains valid and the task record reflects the implementation and focused results.
- [x] 2.2 Run MCP permission, add/remove, and atomic replacement regressions plus strict OpenSpec validation and the CLI build; record exact outcomes and platform limits in Beads.

## Workflow follow-up

- Archive the completed change after its tracked implementation and verification tasks pass, as required by the repository workflow.
