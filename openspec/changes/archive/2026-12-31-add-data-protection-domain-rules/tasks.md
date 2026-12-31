# Tasks

## 1. Module content and sources

- [x] 1.1 Add the static module manifest, metadata, README, changelog, version, source list, seven focused rules, and synthetic examples. Verify boundaries, source attribution, complete inventory, links, and synchronized recursive character count.
- [x] 1.2 Run module metadata, structure, documentation, category, and project-agnostic validation. Confirm the existing coding-standards counterpart remains unchanged.

## 2. CLI, GUI, and package integration

- [x] 2.1 Add focused source tests for canonical discovery, search distinction, CLI inspection and validation, static GUI asset browsing, cancellation, repeated linking, unlinking, and consumer-state preservation.
- [x] 2.2 Add the canonical ID to the installed-package verifier and confirm package inventory and generic asset browsing.
- [x] 2.3 Run focused module and GUI integration tests. Do not claim manual terminal verification from scripted prompts.

## 3. Catalogs and coordination

- [x] 3.1 Update the maintained README, curated module catalog, and marketing name index. Regenerate `cli/MODULES.md` with the repository command.
- [x] 3.2 Add and sync the canonical module specification and terminal-manager delta. Synchronize coordination records and validate the OpenSpec change and canonical specs.

## 4. Completion checks

- [x] 4.1 Run build, lint if applicable, focused tests, CLI list/search/show/validate, catalog freshness, OpenSpec validation, and installed-package GUI verification.
- [x] 4.2 Record exact outcomes, skipped checks, manual GUI and external behavior not verified, Beads status, and commit/push status.

## Verification record

Checked on 2026-12-31:

- `pnpm run lint`: passed.
- `pnpm exec jest cli/src/commands/__tests__/privacy-domain-rules-module.integration.test.ts --runInBand`: passed, 4 tests.
- CLI list, search, show, and validate: passed in the focused integration suite and the packaged privacy-module check.
- `node cli/dist/cli.js catalog --check`: passed; generated catalog is current.
- `openspec validate add-data-protection-domain-rules --strict`: passed.
- `openspec validate --specs`: passed, 74 of 74 specs, including both affected canonical specs.
- `npm run verify:gui-package -- --offline`: CLI build passed and the packed privacy-module inventory, metadata, CLI, and declared-asset check passed. The overall verifier failed later in its broader GUI consumer matrix. Failures observed were a Google Cloud GUI write/asset prompt diagnostic sequence and an automatic-context assertion for `coding-standards/fsharp`. The full package verifier is not a pass.
- The original ignored `cli/dist` tree was restored and matched its pre-build backup: 448 files and 2,733,298 bytes.
- Scripted GUI behavior was exercised. Manual terminal GUI use, provider calls, and consuming-project behavior were not verified.
- Beads task `bd-h9lx` is in progress. Commit and push are pending at this checkpoint.
