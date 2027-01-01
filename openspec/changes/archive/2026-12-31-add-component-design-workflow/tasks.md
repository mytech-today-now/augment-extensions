# Tasks

## 1. Author the workflow module

- [x] 1.1 Create the framework-neutral README, indexed rules, component specification template, and consistent illustrative example; verify each local Markdown link resolves and created guidance contains no em dash characters.
- [x] 1.2 Add the `workflows` manifest with complete file inventory and safe GUI assets, calculate the canonical recursive count, and verify the module with `augx validate` and CLI discovery.

## 2. Integrate and cover the module

- [x] 2.1 Add focused source integration coverage for required content, metadata, inventory, search, details, asset safety, GUI browsing, and link/unlink preservation; verify the new Jest test passes.
- [x] 2.2 Extend installed-package verification, update the maintained catalog and README count, regenerate `cli/MODULES.md`, and update coordination records; verify catalog freshness and package tests.

## 3. Run acceptance checks

- [x] 3.1 Run focused integration tests, build, lint, OpenSpec strict validation, CLI search/show/browse checks, and the installed GUI package verifier; record exact outcomes and remaining unverified behavior.

## Workflow follow-up

- Archive this change after the implementation and applicable validation are complete.

## Validation record

- Focused Jest integration: passed, 5/5. Build and lint: passed. Strict OpenSpec validation and catalog freshness: passed. CLI search and show: passed. `augx validate` passed with advisory recommendations to add code examples to rule files.
- `npm run verify:gui-package` stopped before the component-design checks at the existing accessibility-design JSON assertion. `show --json` returns valid pretty-printed JSON with whitespace after the colon, while that assertion searches for a compact substring. A direct packed install passed component-design search, show, validation, and GUI asset discovery for all 10 declared assets.
- Source integration coverage passed GUI browse/link/unlink and consumer-file preservation. The full installed GUI interaction path did not run past the earlier assertion, and manual terminal GUI behavior remains unverified.
