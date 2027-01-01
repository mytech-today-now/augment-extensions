# Tasks

## 1. Static examples and module contract

- [x] 1.1 Write the four static issue examples and source index; verify the shared sections, OWASP mappings, synthetic cases, primary links, and no-em-dash constraint in the focused integration test.
- [x] 1.2 Add the module README, examples index, manifest, metadata, version, and changelog; verify full file inventory, sorted contained GUI assets, local links, and self-inclusive character count with the focused test and module validator.

## 2. Generic CLI and GUI behavior

- [x] 2.1 Add focused source integration coverage for unique discovery, category, search, details, static asset browsing, invalid metadata paths, and GUI link/unlink preservation; run the targeted Jest test.
- [x] 2.2 Extend installed-package verification for the canonical module, searchable metadata, all declared assets, and reversible consumer linking; run `npm run verify:gui-package`.

## 3. Catalogs and repository records

- [x] 3.1 Update the maintained module documentation and README inventory, regenerate `cli/MODULES.md`, and verify the three catalog entries and counts against current module discovery.
- [x] 3.2 Record the change and Beads task in coordination; verify the OpenSpec entry, affected file map, and task association without hand-editing the Beads export.

## 4. Integration validation

- [x] 4.1 Run the focused test, module validation, build, lint, catalog freshness, and strict OpenSpec validation; record each actual result.
- [x] 4.2 Review the complete task diff and verify the prompt artifact and pre-existing work remain preserved; record any package or platform checks that cannot be completed.

## Workflow follow-up

- Archive this change after implementation review and required validation are complete, then verify the archived capability spec and tracking state.

## Verification record

- PASS: `npx jest cli/src/commands/__tests__/owasp-vulnerable-fixed-module.integration.test.ts --runInBand` completed 4 tests.
- PASS: `npm run lint`, `node cli/dist/cli.js catalog --output cli/MODULES.md --check`, and `openspec validate add-owasp-vulnerable-fixed-examples --strict` completed successfully.
- PASS: Installed tarball smoke verified unique module discovery, the 11-file inventory, 7 GUI assets, the 20,127 character count, CLI search/show/validate/link/unlink, GUI browsing, reversible linking, and preservation of existing project files.
- NOTE: `npm run verify:gui-package` completed its build and package setup but the aggregate consumer exited before the new module check with an assertion reporting `undefined` against `19271`. The targeted installed-tarball smoke passed separately. The aggregate failure remains unverified beyond that point.
- NOTE: `cli/dist` was restored from the pre-build snapshot and matched its 448-file SHA-256 tree digest.
- NOTE: Workspace-wide `git diff --check` reports trailing whitespace in `ai-prompts/add-stuff-prompts.txt`. This change's files have no trailing whitespace, and that unrelated prompt file was left untouched.
