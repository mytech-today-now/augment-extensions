# Tasks

## 1. Module guidance and source integration

- [x] 1.1 Add the module README, manifest, index, focused lifecycle rules, flow and rule template, synthetic scenario, and dated primary sources; verify the file inventory and character count with `node cli/dist/cli.js validate workflows/network-security`.
- [x] 1.2 Add source integration coverage for unique discovery, relevant search, list/show/validate, contained declared assets, metadata-file exclusion, generic GUI workflow listing/details/browsing, neighboring workflow behavior, and link/unlink state preservation; run the focused Jest test.

## 2. Catalog and packaged GUI integration

- [x] 2.1 Add the maintained `modules.md` entry and root README listing, regenerate `cli/MODULES.md` through the canonical catalog command, and verify catalog freshness and inventory counts.
- [x] 2.2 Extend `scripts/verify-gui-package.cjs` for the installed module's metadata, assets, search, show, validation, GUI browse, link, and unlink behavior; run `npm run verify:gui-package` and record the complete result.

## 3. Tracking and verification

- [x] 3.1 Record capability `workflows/network-security`, Beads task `bd-mn3c`, affected files, and applicable rules in `.augment/coordination.json`; verify JSON validity and preserve unrelated task and file mappings.
- [x] 3.2 Run strict OpenSpec validation, the focused integration test, build, module validation, catalog check, whitespace and punctuation checks, and applicable packaged verification; report each result and any remaining unverified behavior.

## Verification outcome

- The focused network-security assertions in the offline packed-package run passed, including metadata, assets, CLI discovery and search, GUI asset resolution, the Workflows filter, browsing, link and unlink, and consumer-file preservation.
- The final `npm run verify:gui-package -- --offline` process exited 1 in the separate incident-response GUI fixture because it expected `Linked version: 1.1.0` in the installed GUI output. The network-security package assertions completed first and passed. An earlier run also stopped in a compliance-evidence fixture; that separate fixture was corrected before the final run. These are recorded as aggregate suite failures, not network-security assertion failures.
- No live network, provider, or consuming-project control was accessed.

## Workflow follow-up

- Archive the change after implementation and required validation, then verify the archived specification.
- Close and sync `bd-mn3c` after the work is verified.
- Follow repository session-completion instructions while staging only task-owned changes and preserving unrelated checkout work.
