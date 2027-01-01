# Tasks

## 1. Source-backed guidance and module contract

- [x] 1.1 Record the official Top 10:2025 and stable ASVS 5.0.0 source URLs, access date, mapping basis, and tagged-release identifier fixture; verify the fixture has 345 unique requirements.
- [x] 1.2 Write ten actionable, project-agnostic rules and multi-language examples; verify each Top 10 category is covered and every ASVS reference matches the selected release.
- [x] 1.3 Synchronize module manifest, metadata, version, changelog, README, source map, file inventory, GUI assets, and character count; verify with repository validators.

## 2. Discovery and package coverage

- [x] 2.1 Add focused Jest coverage for module metadata, source mappings, boundary cases, neighboring modules, and static GUI assets; run the focused test.
- [x] 2.2 Verify CLI list, show, search, validate, link, and unlink in a disposable consumer; confirm unrelated configuration and user files remain unchanged.
- [x] 2.3 Extend the installed-package verifier to discover, search, show, browse every declared asset, and reversibly link the module; run the packaged check.

## 3. Repository records and integration verification

- [x] 3.1 Update the coding-standards specification index, maintained catalogs, and coordination records; verify canonical entries and task-owned file relationships.
- [x] 3.2 Run strict OpenSpec validation, focused tests, build, lint, catalog freshness, module validation, and package verification; record each result and review the task diff.
- [ ] 3.3 Close the Beads task and synchronize native task state after all implementation and verification tasks pass.

## Verification notes

- PASS: `npm run build`.
- PASS: `npm test -- --runInBand cli/src/commands/__tests__/owasp-module.integration.test.ts` (4 tests).
- PASS: `npm run lint`.
- PASS: `node cli/dist/cli.js validate coding-standards/owasp` (validator emitted non-blocking recommendations).
- PASS: `node cli/dist/cli.js catalog --check --output cli/MODULES.md`.
- PASS: `openspec validate add-owasp-coding-standards --strict`.
- PASS: focused installed-tarball OWASP check: discovery, metadata, all 15 assets, CLI commands, and scripted GUI link/unlink preservation.
- FAIL: `npm run verify:gui-package` stops in the unrelated Human-in-the-Loop packaged check before reaching OWASP. The dirty verifier line asserts `metadata.characterCount` against 19271, while the module discovery shape provides `metadata.augment.characterCount`; unmodified HEAD uses the latter. Beads task `bd-o6ld` records the earlier installed-package verification passing.
- NOT RUN: manual terminal GUI interaction. The source and packaged GUI checks use scripted prompt input.

## Workflow follow-up

- Archive `add-owasp-coding-standards` after implementation review and required repository validation are complete.
