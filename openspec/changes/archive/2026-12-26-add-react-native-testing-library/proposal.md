# Proposal

## Why

The repository has no focused, version-aware guidance for React Native Testing Library (RNTL), leaving agents to combine general React, Jest, and native automation modules for component tests. A dedicated module makes RNTL APIs and their JavaScript-only runtime boundary discoverable through the existing Augx module system.

## What Changes

- Add `coding-standards/react-native-testing-library` with project-agnostic rules, examples, synchronized metadata, and dated first-party references.
- Cover current RNTL v14 behavior while clearly separating v13 and older compatibility notes from v14-only async examples.
- Add focused CLI and GUI integration coverage and installed-package assertions for the canonical module and its static assets.
- Update maintained catalogs, module inventories, coding standards specifications, and coordination records where repository conventions require them.
- Keep shared CLI and GUI implementation unchanged unless a focused test demonstrates a generic integration gap.

## Capabilities

### New Capabilities

- `coding-standards/react-native-testing-library`: Project-agnostic React Native Testing Library component-testing guidance and static examples.

### Modified Capabilities

- `terminal-manager`: Include the RNTL module in the maintained coding-standards inventory and verify its generic search, static browsing, linking, unlinking, and packaged assets. Correct the existing explicit inventory to include the already-present Appium module.

## Impact

The change adds module documentation, rules, metadata, and static examples, plus focused CLI integration tests, installed-package assertions, catalog entries, OpenSpec specifications, Beads tracking, and coordination records. A focused regression demonstrated that duplicate normalized module file paths passed generic metadata validation, so the validator now rejects them. No GUI special case or dependency is added, and no React Native toolchain is installed.
