# Proposal

## Why

Scala users need project-agnostic guidance that treats Scala 2.13 and Scala 3 accurately while keeping the consuming project's compiler and build choices authoritative. The current manifest-driven CLI can discover language modules, but this repository has no Scala module for users to browse or link.

## What Changes

- Add the canonical `coding-standards/scala` module with synchronized manifests, dated official references, focused rules, and version-labeled examples.
- Keep Scala 2.13 and Scala 3 syntax and APIs clearly distinguished, and keep framework and library guidance out of scope.
- Reuse manifest-driven CLI and GUI discovery without a Scala-specific menu or registry.
- Add focused CLI and GUI lifecycle coverage, extend installed-package inventories, and update maintained catalogs.
- Record the Scala capability, terminal-manager inventory change, task, and created files in OpenSpec and coordination tracking.

## Capabilities

### New Capabilities

- `coding-standards/scala`: Project-agnostic Scala language and project guidance, explicit Scala 2.13 and Scala 3 boundaries, and static examples.

### Modified Capabilities

- `terminal-manager`: Add the Scala module to the supported coding-standards inventory and define distinct Scala search and management behavior.

## Impact

Adds static module files under `augment-extensions/coding-standards/scala/`, a focused CLI integration test, and a Scala entry in the installed GUI package verifier. Updates the generated module catalog, curated module indexes, coding-standards catalog, terminal-manager specification, and coordination manifest. Generic module discovery and GUI operations already use manifests, so no Scala-specific application branch, dependency, or global version change is expected.
