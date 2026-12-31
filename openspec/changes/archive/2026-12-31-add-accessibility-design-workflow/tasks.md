# Tasks

## 1. Static module

- [x] 1.1 Write the README, focused rules, reusable design record, and fictional example; verify all local links, source references, scope boundaries, and the absence of em dashes.
- [x] 1.2 Add the manifest with complete shipped and GUI asset inventories; run module validation and confirm every declared file and character count.

## 2. Generic GUI behavior

- [x] 2.1 Add source integration coverage for discovery, list, metadata search, details, browsing, invalid asset handling, and disposable-project GUI link and unlink preservation; run the focused Jest test.
- [x] 2.2 Extend the installed-package verifier for module inventory, search, browsing, link and unlink behavior; run `npm run verify:gui-package -- --offline`.

## 3. Repository records and catalogs

- [x] 3.1 Update the maintained README and module catalog, regenerate `cli/MODULES.md`, and verify catalog entries and freshness.
- [x] 3.2 Add the capability and affected-file tracking to `.augment/coordination.json`; use the native Beads CLI for task tracking and verify the task through `bd show`.

## 4. Integration and validation

- [x] 4.1 Run the focused module test, module validation and search commands, package GUI verifier, and strict OpenSpec change/spec validation; inspect relevant links and the task-owned diff.

## Validation note

The full package verifier exited 1 at the pre-existing Access Control package assertion comparing `metadata.characterCount` with the manifest's 48,524 character count. The accessibility-design package metadata, assets, search, details, and GUI browse, cancel, link, and unlink checks ran before that assertion. Direct installed-package `validate`, `search`, and JSON `show` checks passed, and the GUI fixture retained its original configuration and handwritten file. The unrelated Access Control expectation remains unchanged.

## Workflow follow-up

- Archive the change after its tracked implementation and verification tasks are complete.
- Verify the archived result and canonical capability spec.
