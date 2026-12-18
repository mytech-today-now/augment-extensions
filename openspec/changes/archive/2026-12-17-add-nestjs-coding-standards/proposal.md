# Proposal

## Why

NestJS projects currently have no dedicated Augx coding-standards module, so framework-specific architecture and request-pipeline guidance is scattered across general TypeScript, Node.js, API, and security rules. A focused module gives consumers practical NestJS guidance while keeping their declared framework versions, adapters, and tooling authoritative.

## What Changes

- Add a complete `coding-standards/nestjs` module with framework-focused rules, authoritative references, and static TypeScript examples.
- Add the module to maintained catalogs and explicit terminal-manager inventories, and verify its assets in the installed package.
- Add source and installed-consumer coverage for discovery, search, static browsing, validation, linking, cancellation, unlinking, and configuration preservation.
- Keep the GUI manifest-driven, add no runtime dependencies, and leave the workspace version unchanged.

## Capabilities

### New Capabilities

- `coding-standards/nestjs`: Project-agnostic NestJS architecture, HTTP pipeline, security, lifecycle, testing, and operational guidance.

### Modified Capabilities

- `terminal-manager`: Include NestJS in the coding-standards inventory and verify the existing generic search, browse, package, and link flow.

## Impact

The change adds files under `augment-extensions/coding-standards/nestjs/`, one focused CLI integration test, catalog and OpenSpec updates, and additive assertions in `scripts/verify-gui-package.cjs`. It does not change production CLI or GUI behavior, module discovery, automatic context selection, dependencies, or the workspace version.
