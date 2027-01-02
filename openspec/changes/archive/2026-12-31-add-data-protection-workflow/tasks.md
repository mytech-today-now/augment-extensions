# Tasks

## 1. Module content and inventory

- [x] 1.1 Add the static manifest, navigable README, index, focused lifecycle rules, worksheet, and synthetic end-to-end data-leak scenario.
- [x] 1.2 Validate project-agnostic boundaries, local links, synthetic content, complete inventories, GUI asset paths, and canonical character count.

## 2. CLI, GUI, and package integration

- [x] 2.1 Add focused source tests for discovery, search, CLI inspection and validation, static GUI browsing, cancellation, linking, unlinking, and consumer-state preservation.
- [x] 2.2 Add the canonical ID to the installed-package verifier and verify packaged inventory, assets, CLI commands, and generic GUI lifecycle.
- [x] 2.3 Run focused module and GUI integration tests. Do not claim manual terminal verification from scripted prompts.

## 3. Catalogs and coordination

- [x] 3.1 Update maintained README, curated module catalog, and marketing name index. Regenerate `cli/MODULES.md` with the repository command.
- [x] 3.2 Add the canonical module specification and terminal-manager delta. Synchronize coordination records and validate OpenSpec.

## 4. Completion checks

- [x] 4.1 Run build, lint, focused tests, CLI list/search/show/validate, catalog freshness, OpenSpec validation, and installed-package GUI verification where supported.
- [x] 4.2 Record exact outcomes, limitations, Beads status, and commit/push status.

## Verification record

Checked on 2026-12-31:

- `npm run build`: passed.
- `pnpm run lint`: passed.
- `pnpm exec jest cli/src/commands/__tests__/data-protection-workflow-module.integration.test.ts --runInBand`: passed, 5 tests.
- CLI list, search, JSON show, Markdown show, and validation commands passed. `node cli/dist/cli.js validate workflows/data-protection` reported the exact 36,110 character count and six nonblocking recommendations to add code examples to rule files.
- `node cli/dist/cli.js catalog --output cli/MODULES.md --check`: passed.
- `node --check scripts/verify-gui-package.cjs`: passed.
- `openspec validate add-data-protection-workflow --strict`: passed.
- `npm run verify:gui-package -- --offline`: the package build passed, but the full verifier timed out after its configured 1,200,000 millisecond consumer limit. It returned `ETIMEDOUT` and `SIGTERM` for the packed Unicode-path consumer. The full package verifier is not a pass.
- Targeted checks against the npm-packed consumer produced during that run passed: packaged CLI list, search, validation, and `show` for all 10 declared GUI assets; CLI link/unlink preserved unrelated synthetic configuration; scripted installed GUI browsed every asset as text, canceled a link, linked and unlinked the module, preserved unrelated configuration, and did not execute documentation.
- `openspec validate --specs`: passed for 75 specs after replacing the generated purpose placeholder in the new canonical capability spec.
- No manual TTY GUI, provider, or consuming-system control behavior was verified. No external service, release, deployment, or push action was performed.
- Beads task `bd-v5um` was closed after integration into the 3.10.19 release candidate. The focused workflow suite passes 5/5, source and packed module validation pass, and the earlier targeted packed-consumer checks cover all 10 assets and the GUI link/unlink lifecycle. The full GUI package verifier timeout remains documented as a limitation.
