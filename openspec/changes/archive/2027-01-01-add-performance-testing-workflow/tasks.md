# Tasks

## 1. Module guidance

- [x] 1.1 Add the README, focused rules, examples index, and synthetic decision record; verify every internal link resolves and the guidance covers load, stress, soak, safety, criteria, outcomes, and regression limits in the focused module test.
- [x] 1.2 Add the current-schema manifest with complete `files` and contained `guiAssets`; verify manifest structure, category, recursive character count, and documentation validation with the focused module test.

## 2. Discovery, catalogs, and package integration

- [x] 2.1 Add source coverage for workflow discovery, metadata, search, safe asset browsing, and GUI and CLI link/unlink preservation; verify with `npm run test:vitest -- tests/performance-testing-module.test.ts` and the relevant GUI integration tests.
- [x] 2.2 Update the root inventory and curated catalog, regenerate the CLI catalog, and pin module files to LF; verify with the catalog check and a clean module-specific Git diff.
- [x] 2.3 Extend the installed-package verifier for module discovery, validation, search, all declared assets, and generic linking. A focused installed-tarball consumer check passed these package paths. The full `npm run verify:gui-package` attempt failed before the new checks at the existing Rails unlink fixture because its disposable `.augment/extensions.json` could not be saved; the prior configuration was preserved.

## 3. Coordination and completion evidence

- [x] 3.1 Record the capability, Beads task, affected files, and applied rules in coordination; verify JSON validity, expected file ownership, and `openspec validate add-performance-testing-workflow`.
- [x] 3.2 Run the focused module and GUI integration tests plus applicable repository checks; record each command and result in `bd-emsk` before closing it.

## Workflow follow-up

- Archive the OpenSpec change after implementation and required validation are complete, then verify the archived specification.
- Follow the repository's session-completion instructions to sync Beads, commit and push the completed changes, and verify the resulting remote status.
