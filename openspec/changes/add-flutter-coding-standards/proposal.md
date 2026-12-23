# Proposal

## Why

Flutter applications need framework-specific guidance for widgets, lifecycle, adaptive UI, accessibility, and platform integration. The existing Dart module intentionally covers the language and SDK, so a separate Flutter module is needed without broadening Dart's identity or search results.

## What Changes

- Add the canonical `coding-standards/flutter` module with versioned metadata, official-source references, focused rules, and complete examples.
- Use the existing manifest-driven CLI and GUI discovery, search, browse, link, unlink, and validation paths.
- Extend only the packaged GUI verifier's explicit module inventories and the maintained catalogs that list modules.
- Add observable positive, negative, edge, packaged-GUI, and Dart-regression coverage.
- Update the coding-standards catalog and terminal-manager inventory specifications, plus coordination tracking.

## Capabilities

### New Capabilities

- `coding-standards/flutter`: Project-agnostic Flutter application guidance, compatibility policy, and browsable module assets.

### Modified Capabilities

- `terminal-manager`: Include the Flutter module in the existing explicit coding-standards GUI and package verification inventory and specify distinct Flutter search behavior.

## Impact

The change adds files under `augment-extensions/coding-standards/flutter/`, updates the existing project-agnostic URL validator for official Flutter documentation hosts, adds a focused CLI/GUI integration test, adjusts the package verifier and generated catalogs, and records the feature in OpenSpec and `.augment/coordination.json`. Module manifests already drive discovery and GUI rendering, so no registry, GUI renderer, runtime dependency, global version change, or release operation is expected.
