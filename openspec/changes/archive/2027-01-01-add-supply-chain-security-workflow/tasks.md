# Tasks

## 1. Module content and manifest

- [x] 1.1 Add the navigable README and numbered rules for SBOMs, provenance, signing, dependency scanning, vendor risk, and release operations; verify the specified topics, primary references, failure paths, and no em dash characters.
- [x] 1.2 Add the adaptable supply-chain record and clearly labeled synthetic release scenario; verify all examples are internally consistent and contain no real credentials or implied production results.
- [x] 1.3 Add the canonical manifest with complete `files` and contained `guiAssets`; run module validation and verify the self-inclusive character count and rejection of malformed or missing files.
- [x] 1.4 Add a focused source integration test for unique discovery, list, search, show, GUI browse, repeated link and unlink, consumer-state preservation, and invalid module fixtures; run that Jest test.

## 2. Catalog and package integration

- [x] 2.1 Add the module to the curated root catalog, generate the CLI catalog with `augx catalog --output cli/MODULES.md`, and declare the module-scoped LF rule; verify counts, catalog freshness, and the scoped diff.
- [x] 2.2 Extend installed-package verification for the canonical ID, manifest inventory, GUI assets, search, show, validation, link, and unlink; run the installed-consumer verifier.

  - Verification note: The full offline verifier's existing design-system repeated-link subprocess returned a null exit status under its 30-second process limit, before reaching the new module checks. A focused installed-package consumer check passed the supply-chain CLI and GUI flows, and an isolated installed design-system link, repeat link, and unlink check also passed with a 120-second process limit.

## 3. Tracking and verification

- [x] 3.1 Record the capability, Beads task, affected files, and applicable rules in the coordination manifest; verify JSON validity and task ownership without changing unrelated records.
- [x] 3.2 Run focused module tests, CLI discovery checks, module validation, build, changed-file lint, catalog check, strict OpenSpec validation, and installed-package verification; report every outcome and limitation.

  - Verification note: The focused Jest suite passed 5 of 5 tests, the build and changed-file lint passed, CLI list/search/show/validate and catalog freshness checks passed, and strict OpenSpec validation passed. The full offline package verifier reported the design-system null exit status above; the focused package consumer verification passed.

## Workflow follow-up

- Archive the OpenSpec change after implementation and required validation, then verify the archived specification.
- Follow repository session-completion instructions for Beads synchronization and remote publication while preserving unrelated checkout work.
