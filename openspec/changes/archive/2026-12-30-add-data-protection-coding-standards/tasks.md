# Tasks

## 1. Module content and source coverage

- [x] 1.1 Add the complete static module manifest, metadata, README, changelog, version, source references, seven focused rules, and synthetic examples; verify every declared file exists, documentation links resolve, the character counts agree, and `node cli/dist/cli.js validate coding-standards/data-protection` passes.
- [x] 1.2 Add source integration coverage for canonical identity, category, aliases, search separation, content topics, safe examples, declared assets, details, static browsing, and reversible GUI linking; verify the focused Jest file passes.

## 2. Catalog and coordination integration

- [x] 2.1 Update the maintained README and module catalogs, coding-standards index, terminal-manager spec delta, and `.augment/coordination.json`; regenerate `cli/MODULES.md` and verify catalog freshness, inventory parity, and strict change validation.

## 3. Installed consumer and GUI lifecycle

- [x] 3.1 Extend `scripts/verify-gui-package.cjs` to assert the packed module inventory, validation, search, show, GUI asset browsing, link, unlink, cancellation, and consumer-state preservation; verify `npm run verify:gui-package` completes successfully.

## 4. Completion checks

- [x] 4.1 Run the focused integration test, GUI integration tests, module validation, catalog check, and strict OpenSpec checks; record exact outcomes and any unavailable manual TTY or external-provider evidence.

## Verification Results

- `npm run build`: passed.
- `npm run lint`: passed.
- `npx jest cli/src/commands/__tests__/data-protection-module.integration.test.ts --runInBand`: passed, 3 tests.
- `npx vitest run tests/gui-integration.test.ts`: passed, 45 tests.
- `node cli/dist/cli.js validate coding-standards/data-protection`: passed with advisory warnings. The validator flags the RFC host as a possible project-specific URL and recommends code examples in each rule; the module keeps language-neutral rules and supplies static examples in its examples directory.
- `node cli/dist/cli.js catalog --output cli/MODULES.md --check`: passed, catalog is up to date.
- `npm run verify:gui-package -- --offline`: passed, 620 installed-package checks on Node v24.14.1. Earlier full runs hit disposable consumer config-save failures during existing GUI lifecycle cases; the final complete run passed.
- `openspec validate add-data-protection-coding-standards --strict`: passed before archive.
- `openspec validate --specs --strict`: passed, 72 specs.
- Manual terminal TTY and external-provider behavior: NOT VERIFIED. The GUI lifecycle was exercised with scripted prompts in source and installed-package checks.
- The repository-wide archived-task audit still reports the pre-existing archived Scala change with 5 incomplete tasks; this change has all tasks completed.

## Workflow follow-up

- Archive this change after its tasks and strict validation pass, sync its delta into the canonical specifications, close `bd-ix4q`, run `bd sync`, and push the committed task changes as required by the repository session-completion instructions.
