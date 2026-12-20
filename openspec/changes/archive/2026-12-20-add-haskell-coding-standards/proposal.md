# Proposal

## Why

Haskell projects need reusable guidance for type-driven design, lazy evaluation, effect boundaries, resource safety, concurrency, and package compatibility. A dedicated language module makes that guidance available through the existing Augx discovery and terminal GUI flows.

## What Changes

- Add the canonical `coding-standards/haskell` module with synchronized manifests, source records, focused rules, and a small Haskell 2010 example package.
- Keep compiler and language-edition guidance explicit, with no universal GHC or framework requirement.
- Use manifest-driven CLI and GUI discovery, search, static browsing, linking, and unlinking.
- Add exact official Haskell, GHC, and Cabal documentation hosts to project-agnostic validation and cover unknown and lookalike hosts.
- Extend maintained catalogs, explicit installed-package inventories, GUI lifecycle verification, and the coding-standards and terminal-manager specifications.

## Capabilities

### New Capabilities

- `coding-standards/haskell`: Project-agnostic Haskell language guidance, compatibility boundaries, and browsable assets.

### Modified Capabilities

- `terminal-manager`: Include Haskell in the explicit coding-standards browse and installed-package inventory and specify Haskell search, details, and lifecycle behavior.

## Impact

The change adds files under `augment-extensions/coding-standards/haskell/`, extends the project-agnostic source scanner and official documentation host allowlist, adds focused module integration coverage, updates the package verifier and generated catalogs, and records the capability in OpenSpec and coordination tracking. Module discovery and GUI rendering are manifest-driven, so no Haskell-specific menu or registry branch is expected.
