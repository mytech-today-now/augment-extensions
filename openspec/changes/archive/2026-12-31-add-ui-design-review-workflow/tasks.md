# Tasks

## 1. Coordinate implementation

- [x] 1.1 Create or update the native Beads task and .augment/coordination.json relationships, then inspect the shared-file diff to confirm existing task and coordination data remains intact.

## 2. Write the static workflow

- [x] 2.1 Add the complete workflows/ui-design-review manifest, README, numbered review rules, and fictional synthetic example. Verify all links and declared files, confirm the example makes no real-product claims, ensure generated content contains no em dash characters, and run the canonical module validator with a matching character count.

## 3. Verify source discovery and lifecycle

- [x] 3.1 Add and run a focused workflow integration test covering metadata, documentation, discovery, searches, guidance display, every declared GUI asset, unsafe and missing assets, and disposable-fixture GUI link and unlink preservation.
- [x] 3.2 Add the workflow to the curated modules.md index and marketing names list, regenerate cli/MODULES.md with Augx, and confirm catalog freshness. The generated catalog check passes. The shared checkout's exhaustive README inventory also contains concurrently added modules, so no checkout-wide count is recorded here.

## 4. Verify installed package behavior

- [x] 4.1 Add the module to scripts/verify-gui-package.cjs inventory and cover packaged metadata, assets, search, CLI display, GUI asset browsing, cancellation, linking, unlinking, and unrelated fixture-state preservation.
- [x] 4.2 Build the CLI and run the offline installed GUI package verifier. The build succeeded. The full offline verifier exited 1 before reaching the UI workflow checks because its earlier `workflows/accessibility-design` package assertion could not find that separate module. A targeted check against the installed package passed for UI discovery, list/search/show/validate, all nine GUI assets, simulated browse/cancel/link/unlink, and preservation of existing fixture settings and user-authored files. This is automated GUI simulation, not manual terminal use.

## 5. Verify completion

- [x] 5.1 Run strict OpenSpec validation and verify the final changed-file list and module acceptance criteria before archive.

## Workflow follow-up

- Archive the OpenSpec change only after all implementation and required verification tasks are complete, then validate the archived result.
- Close the Beads task with the actual verification evidence and run the repository-required Beads and Git delivery steps.
