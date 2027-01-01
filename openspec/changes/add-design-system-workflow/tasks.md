# Tasks

## 1. Static module

- [x] 1.1 Write the README, focused rules, and illustrative examples for the full design-system lifecycle; verify local links, requested topics, project-specific decision boundaries, and absence of em dash characters.
- [x] 1.2 Add the manifest with complete `files` and `guiAssets` inventories; verify metadata, declared-file parity, project-agnostic validation, and matching README and manifest character counts.

## 2. Generic GUI coverage

- [x] 2.1 Add focused source integration coverage for discovery, list, search, details, validation, declared static assets, malformed metadata, and disposable-project GUI link and unlink preservation; run the focused Jest test.
- [x] 2.2 Extend installed-package assertions for the module and its GUI assets, then run `npm run verify:gui-package -- --offline` and record the result. The design-system packaged metadata, assets, search, validation, and GUI link/unlink smoke pass; the shared verifier still returns nonzero in a later GUI consumer check (`false !== true`).

## 3. Catalogs and local tracking

- [x] 3.1 Update the maintained README inventory and `modules.md`, regenerate `cli/MODULES.md` with the supported catalog command, and verify counts and catalog freshness.
- [x] 3.2 Link the OpenSpec capability and affected files to the native Beads task in `.augment/coordination.json`; verify the local task and coordination entries without syncing a remote.

## 4. Integration and validation

- [x] 4.1 Run the module validation, CLI discovery and search checks, focused source test, build, and applicable lint checks; record exact command outcomes.
- [x] 4.2 Run strict validation for the change and specifications, verify all declared links and assets, and inspect the final task-owned diff for unintended files or em dash characters. The change validates, all 80 canonical specs pass, and the targeted asset, link, whitespace, and dash audits pass.

## Workflow follow-up

- Archive this change after its tracked implementation and verification tasks are complete, then verify the archived change and canonical capability spec.
