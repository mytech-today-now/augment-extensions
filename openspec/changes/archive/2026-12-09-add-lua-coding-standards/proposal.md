# Proposal

## Why

The repository has no focused Lua standards module, leaving teams without a reliable place to check version-sensitive language, library, module-loading, and security guidance. A sourced module will make standard Lua guidance discoverable in the existing CLI and terminal GUI while keeping runtime behavior and dialect boundaries explicit.

## What Changes

- Add `coding-standards/lua` with synchronized manifests, compatibility notes, focused rules, sources, and offline examples.
- Extend automatic module context to select linked Lua guidance from `.lua` paths.
- Extend project-agnostic validation to scan Lua source files and recognize exact official Lua documentation hosts.
- Add module integration and installed-package coverage for discovery, search, static browsing, link/unlink, and preservation of unrelated project state.
- Update the existing coding-standards GUI inventory, module catalogs, OpenSpec index, and coordination records.

## Capabilities

### New Capabilities

- `coding-standards/lua`: Project-agnostic guidance and browseable static assets for standard Lua, with LuaJIT and Luau boundaries made explicit.

### Modified Capabilities

- `terminal-manager`: Include Lua in the declared coding-standards inventory and verify its existing search, browse, and link behavior.
- `automatic-module-context`: Recognize `.lua` source paths for linked Lua standards.

## Impact

Affected areas include the new Lua module, `cli/src/lib/context-refresh.ts`, `cli/src/utils/module-system.ts`, their tests, the Lua module integration test, `scripts/verify-gui-package.cjs`, the terminal-manager and automatic-module-context specifications, coding-standards indexes, generated and curated catalogs, `.gitattributes`, and `.augment/coordination.json`. No Lua runtime, package, or Lua-specific GUI registry is introduced.
