# Proposal

## Why

Dart projects need version-aware, project-agnostic language guidance for types, API boundaries, asynchronous code, dependencies, and testing. Adding the module to the existing manifest-driven path makes those rules discoverable and browseable without a Dart-specific GUI registry.

## What Changes

- Add `coding-standards/dart` with synchronized metadata, focused language rules, official references, and dependency-free Dart 3 examples.
- Cover Dart language version 3.0 and later, while leaving each consuming project's SDK and platform support declarations authoritative.
- Add focused source and installed-package coverage for validation, search, GUI browsing, static assets, and link lifecycle.
- Update maintained catalogs, coding-standards indexes, and terminal-manager inventory.

## Capabilities

### New Capabilities

- `coding-standards/dart`: Project-agnostic Dart language guidance, compatibility baseline, examples, and verified module assets.

### Modified Capabilities

- `terminal-manager`: Include the Dart module in coding-standards browsing and search coverage, preserving manifest-driven discovery and scoped linking.

## Impact

Adds module documentation and examples, an integration test, installed-package verifier assertions, maintained catalog entries, OpenSpec deltas, and coordination metadata. The module uses the existing discovery and GUI paths, adds no repository dependencies, and does not require a root version change.
