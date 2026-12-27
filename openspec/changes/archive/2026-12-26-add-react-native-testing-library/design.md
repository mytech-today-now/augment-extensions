# Design

## Context

The CLI discovers manifests recursively and the GUI consumes their metadata, inventories, and optional `guiAssets`. Existing module tests exercise generic discovery and lifecycle behavior. The package verifier has explicit checks for recently added modules, and OpenSpec maintains an explicit coding-standards inventory. See `proposal.md` for motivation.

## Goals / Non-Goals

**Goals:**

- Provide a complete, source-backed RNTL module with synchronized manifest and metadata.
- Prove search, show, validation, GUI browsing, link lifecycle, and installed-package asset behavior through existing seams.
- Preserve the module boundaries between RNTL component tests, React and Jest guidance, and device-level Appium tests.

**Non-Goals:**

- Add React Native, RNTL, renderer, or test-runner dependencies to the Augx workspace.
- Install or run an application toolchain, simulator, emulator, device, or live service.
- Add a module-specific CLI registry, GUI branch, or example execution path.

## Decisions

- Use canonical ID `coding-standards/react-native-testing-library`, with manifest name `react-native-testing-library-standards` and module version `1.0.0`. Keep tags specific to RNTL and its package identity so searches do not make the React, Jest, or Appium modules aliases for this module.
- Record the checked RNTL 14.1.1 compatibility snapshot and use v14 async APIs in examples. Label older synchronous behavior separately, and direct consumers to their lockfile and current official compatibility documentation.
- Keep examples as complete static source snippets in `examples/README.md`. This makes prerequisites and expected behavior reviewable without introducing a React Native project or running native tools.
- Declare every shipped file and every intended GUI asset in module metadata. Exercise generic discovery, search, validation, file browsing, and lifecycle using existing CLI and injectable prompt interfaces.
- Extend the generic manifest validator to reject duplicate normalized file paths. A focused regression demonstrated that duplicate paths passed metadata validation, including case and separator variants that can alias on Windows.
- Extend the installed-package verifier only for RNTL-specific manifest, metadata, search, and declared asset assertions. Leave shared discovery and GUI code untouched because focused integration coverage confirms the manifest-driven flow already works.
- Update generated `cli/MODULES.md` with its catalog command, update curated `modules.md` directly, and add the module to canonical coding-standards and terminal-manager inventories. The latter inventory also needs the already-present Appium ID to match the verified source manifests.

## Risks / Trade-offs

- [RNTL APIs and package compatibility change over time] -> Date the sources and example baseline, label version-specific behavior, and require the consuming project's pinned versions to decide upgrades.
- [A successful component test can be mistaken for native proof] -> State the Node.js renderer boundary in rules, examples, and the capability specification.
- [A growing explicit module inventory can drift from package contents] -> Assert the canonical ID and browseable files in the installed-package verifier and update the OpenSpec inventory in the same change.

## Migration Plan

There is no change to existing module links or consumer configuration. Consumers can link the new canonical ID independently and keep their existing React, Jest, or Appium modules.
