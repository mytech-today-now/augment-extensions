# Proposal

## Why

The repository has separate Java and Spring guidance but no independently discoverable Kotlin coding-standards module. Kotlin developers need sourced language guidance that respects the consuming project's compiler and target configuration while remaining distinct from JVM, Android, and multiplatform conventions.

## What Changes

- Add `coding-standards/kotlin` with synchronized module metadata, focused rules, official references, and deterministic Kotlin examples.
- Extend project-agnostic validation to inspect Kotlin source and script files and recognize official source hosts used by this module.
- Add focused tests for module validation, search, static GUI browsing, link lifecycle, package inclusion, and Kotlin search separation from Java and Spring.
- Update maintained coding-standards and terminal-manager specifications, catalogs, package inventories, and coordination records.

## Capabilities

### New Capabilities

- `coding-standards/kotlin`: Project-agnostic Kotlin guidance, compatibility boundaries, sourced examples, and verifiable module assets.

### Modified Capabilities

- `terminal-manager`: Include Kotlin in coding-standards search, static browsing, installed-package inventory, and scoped link lifecycle behavior.

## Impact

Adds a Kotlin module, a focused CLI integration test, Kotlin source scanning, installed-package verifier assertions, catalog and OpenSpec entries, and Beads coordination. Existing manifest discovery and GUI behavior are reused. No dependencies or root version changes are required.
