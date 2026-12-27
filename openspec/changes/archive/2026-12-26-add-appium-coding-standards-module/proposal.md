# Proposal

## Why

The repository has no focused Appium guidance, so agents cannot find, validate, browse, or link Appium standards through the existing Augx CLI and terminal manager. Adding a source-backed module and package-level regression coverage makes Appium automation guidance available without coupling it to Playwright, a client language, or device tooling.

## What Changes

- Add `coding-standards/appium` with project-agnostic rules, examples, metadata, compatibility boundaries, and checked first-party references.
- Register the module in maintained catalogs and the coding standards and terminal manager specifications.
- Add focused CLI and GUI integration coverage and extend installed-package verification for Appium discovery and browsable assets.
- Keep the generic manifest discovery and GUI implementation unchanged unless a focused regression proves they fail for this valid module.
- Track implementation under Beads issue `bd-rwim`.

## Capabilities

### New Capabilities

- `coding-standards/appium`: Project-agnostic Appium testing and automation guidance, source references, examples, and synchronized module identity.

### Modified Capabilities

- `terminal-manager`: The canonical Appium module must be searchable, browsable as static text, linkable, unlinkable, and present in package verification using the existing generic flows.

## Impact

The change adds Markdown and JSON files under `augment-extensions/coding-standards/appium/`, a focused integration test, package verification assertions, catalog entries, OpenSpec specifications, and a coordination record. It adds no dependencies, does not install Appium or platform tooling, and does not change shared CLI or GUI behavior unless repository evidence requires it.
