# Tasks

## 1. Static guidance and manifest

- [x] 1.1 Add the indexed workflow README, focused rules, synthetic examples, and manifest with complete `files` and `guiAssets` inventories and a self-inclusive character count; verify `node cli/dist/cli.js validate workflows/observability` and documentation link validation pass.

## 2. Source discovery and generic GUI coverage

- [x] 2.1 Add `tests/observability-module.test.ts` to verify one canonical module, category and structure, calculated character count, contained assets, internal links, search terms, and required content and boundaries; verify the focused Vitest test passes.
- [x] 2.2 Extend the focused test to show the module through the built CLI and exercise generic GUI search, details, every declared asset, link, unlink, and preservation of unrelated links, settings, and authored files; verify the focused test passes.

## 3. Catalogs, coordination, and installed package

- [x] 3.1 Pin module paths to LF in `.gitattributes`, update `README.md` and `modules.md`, regenerate `cli/MODULES.md`, and record the capability, Beads issue, rules, and affected files in `.augment/coordination.json`; verify the CLI catalog check and strict OpenSpec validation pass.
- [x] 3.2 Extend `scripts/verify-gui-package.cjs` to verify the packaged manifest, exact inventory, calculated metadata, search, show, every GUI asset, invalid asset boundaries, and disposable GUI link/unlink preservation; verify `npm run verify:gui-package -- --offline` passes without contacting the npm registry.

## 4. Final verification and tracking

- [x] 4.1 Run the focused module and GUI integration tests, build, lint, CLI validation, catalog check, strict OpenSpec validation, and installed GUI package verifier; record actual results and map each acceptance requirement and material risk to evidence.
- [x] 4.2 Close Beads task `bd-8ms2` only after required checks pass, update coordination to the verified implementation state, and synchronize Beads; verify the task is closed and the coordination record names the final files.

## Workflow follow-up

- Archive `add-observability-workflow` after the tracked implementation, verification, Beads, and coordination work is complete, then verify the archived capability and repository status.
