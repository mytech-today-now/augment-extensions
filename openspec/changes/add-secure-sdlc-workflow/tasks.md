# Tasks

## 1. Create the static lifecycle module

- [x] 1.1 Add the README, stage and handoff rules, synthetic end-to-end example, reusable record template, and manifest.
- [x] 1.2 Calculate and synchronize the recursive character count, declared inventory, GUI assets, metadata, and LF attributes.

## 2. Verify source behavior

- [x] 2.1 Add focused integration coverage for canonical discovery, metadata, search, list/show/validate, catalog presence, safe assets, malformed metadata, and generic GUI link/unlink preservation.
- [x] 2.2 Run the focused integration test and CLI module validation.

## 3. Integrate maintained inventories and package verification

- [x] 3.1 Add the module to the curated README and modules.md, update applicable totals, and regenerate cli/MODULES.md with the documented catalog command.
- [x] 3.2 Extend installed-package verification for module inclusion, metadata, search, readable assets, and consumer link/unlink behavior.
- [ ] 3.3 Add the module capability and task file mappings to coordination metadata without rewriting unrelated work.

## 4. Run the requested quality gates

- [x] 4.1 Validate the OpenSpec change and relevant canonical specs.
- [x] 4.2 Run focused coverage, build, lint, catalog freshness, and the installed GUI package verifier; record actual outcomes and unverified boundaries.

## 5. Finish repository tracking

- [ ] 5.1 Update the native Beads task with implementation and verification outcomes when the existing Beads sync permits safe access.
- [ ] 5.2 Archive the completed OpenSpec change after applicable validation and leave unrelated work out of the task commit and push.

## Verification notes

- `npm test -- --runInBand cli/src/commands/__tests__/secure-sdlc-workflow-module.integration.test.ts`: passed, 1 suite and 4 tests.
- `node cli/dist/cli.js validate workflows/secure-sdlc`: passed with optional code-example warnings; actual and declared count both 40,913.
- `node cli/dist/cli.js catalog --output cli/MODULES.md --check`: passed.
- `openspec validate add-secure-sdlc-workflow --type change --strict --no-interactive`: passed.
- `npm run build` and `npm run lint` in the isolated source copy: passed.
- The online `npm run verify:gui-package` install timed out. An offline retry installed the package but the full verifier timed out on repeated linking of the existing `workflows/design-debt` before reaching the secure-SDLC assertions. Direct installed-package list, show, search, validate, GUI asset browsing, and secure-SDLC CLI and injected-GUI link/unlink checks passed.
- No manual terminal GUI inspection was performed; GUI behavior was verified through automated prompt injection.
- `augx init beads` could not verify `.beads/embeddeddolt` and made no Beads changes. Native Beads status did not return, so coordination task mapping and Beads updates remain pending.
