# Tasks

## 1. Module content and metadata

- [x] 1.1 Add the module README, focused rules, examples guide, reusable worksheet, and clearly synthetic untested example; verify all requested stages and boundaries are present and no em dash appears in authored files.
- [x] 1.2 Declare every module file and only contained readable Markdown in `files` and `guiAssets`; calculate the recursive character count with the canonical helper and verify `augx validate workflows/information-architecture` passes.

## 2. Source CLI and GUI integration

- [x] 2.1 Add focused source integration coverage for canonical discovery, relevant searches, unrelated-query exclusions, metadata and path failures, declared asset browsing, and disposable GUI link and unlink behavior; verify the focused Jest test passes.
- [x] 2.2 Confirm the generic module-manager source supports the module without a production registry or special case; verify the focused test exercises existing discovery, detail, browsing, and lifecycle paths.

## 3. Catalogs and coordination

- [x] 3.1 Update the curated root catalog and README module inventory without losing existing work; verify counts and module links match the current source inventory.
- [x] 3.2 Regenerate `cli/MODULES.md` with `augx catalog --output cli/MODULES.md` and verify `augx catalog --output cli/MODULES.md --check` passes.
- [x] 3.3 Add the module's LF rule and update `.augment/coordination.json` with this change and Beads task; verify both files parse and point to the correct module, spec, task, and affected files.

## 4. Installed package coverage

- [x] 4.1 Extend `scripts/verify-gui-package.cjs` to assert packaged discovery, metadata, every declared asset, focused and unrelated searches, and generic GUI link and unlink with consumer state preservation; verify the script includes the canonical module ID and no GUI production special case is needed.

## 5. End-to-end verification

- [x] 5.1 Run the focused Jest integration test, module validation, catalog consistency check, TypeScript build, and installed GUI package verifier; record each actual result and any manual TTY limitation.
- [x] 5.2 Run strict OpenSpec validation for the change and verify every requirement scenario is valid and every tracked task above is complete.

## Verification record

- The focused Jest integration test passed all 6 tests.
- `node cli/dist/cli.js validate workflows/information-architecture` passed with the declared and calculated character count both 40,360. It reported only generic recommendations to add code examples to prose-focused rules.
- `node cli/dist/cli.js catalog --output cli/MODULES.md --check` passed.
- The installed-package verification build completed. The broad package verifier reported an injected GUI fixture assertion (`false !== true`) and invalid follow-up menu actions on one run. A direct installed-consumer rerun proceeded through the information-architecture package and GUI lifecycle checks, then stopped at the Access Control fixture assertion because `metadata.characterCount` was undefined while `module.json` declared `augment.characterCount` as 48,524. That fixture is outside this change and was left untouched.
- Manual TTY verification with `node cli/dist/cli.js gui` found the module, displayed its details, and opened the synthetic example. The GUI was exited without changing consumer configuration.
- The GUI behavior was also exercised through the injectable prompt fixture. No real user research or usability evidence was produced.
- Strict OpenSpec validation passed with no issues.

## Workflow follow-up

- Archive the completed change with the configured OpenSpec CLI after tracked tasks and validation are complete.
- Verify the archived change and synchronized main capability specification.
