# Tasks

## 1. Appium module and focused behavior coverage

- [x] 1.1 Add the cross-language Appium manifest, synchronized metadata, versioned rules, README, changelog, checked sources, and safe examples; verify `augx validate coding-standards/appium` passes, inventories are exact, and the example parses without contacting Appium.
- [x] 1.2 Add the focused Appium module integration test for metadata, discovery, search isolation, list/show/validate, CLI and GUI lifecycle, static asset browsing, malformed metadata and unsafe paths; verify it passes against temporary project configuration and preserves sibling settings.

## 2. Catalog and installed-package integration

- [x] 2.1 Update the curated root module catalog, generated CLI catalog, coding standards index, terminal-manager spec, and coordination record; verify each Appium module entry occurs once and `openspec validate add-appium-coding-standards-module --strict` passes.
- [x] 2.2 Extend installed-package verification with the Appium ID, Appium-specific search queries, and declared asset checks; verify the package checker resolves every Appium browse asset from the packed consumer.

## 3. Integration verification

- [x] 3.1 Run the focused Appium integration test, package verification, relevant GUI and module suites, lint, and build as supported; record exact results and any platform or device behavior not exercised.
- [x] 3.2 Review the full diff and checkout status; verify the unrelated pre-existing prompt edit is unchanged and excluded from task changes.

## Workflow follow-up

- Sync the new capability and terminal-manager requirement into the main specifications and archive this change after implementation verification.
- Close Beads issue `bd-rwim`, run the required Beads sync, and deliver the scoped commit to the current branch after checking release automation and the remote branch state.
