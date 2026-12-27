# Tasks

Native Beads issue `bd-x0wd` tracks this complete checklist. Beads changes are made with `bd`; OpenSpec does not create or update the issue automatically.

## 1. Module content

- [x] 1.1 Add the canonical `workflows/openspec` manifest, README, focused lifecycle rules, and one internally consistent worked example; verify declared files and GUI assets match disk, `augx validate workflows/openspec` passes, and module text contains no em dash characters.
- [x] 1.2 Verify the example proposal, delta spec, ordered tasks, implementation gates, and verification notes describe the same observable change and accurately distinguish Beads from OpenSpec and coordination behavior.

## 2. Actual-module GUI integration

- [x] 2.1 Add an integration test that discovers the real `workflows/openspec` manifest, searches it, browses its README and rules/example as static text, selects it through the normal GUI flow, links and unlinks it, and preserves a pre-existing sibling link and project settings; run the focused Jest test.

## 3. Maintained inventories

- [x] 3.1 Update the curated module catalog, generated CLI catalog, README inventory, alphabetized module names, and project context to include the real module and its verified character count; run catalog generation and `augx catalog --output cli/MODULES.md --check`.

## 4. Verification and closeout readiness

- [x] 4.1 Run module validation, real-module GUI integration, relevant GUI regression coverage, installed-package verification, catalog check, and strict OpenSpec validation; record exact results and any unverified behavior before archive.

### Verification record

- `node cli/dist/cli.js validate workflows/openspec --verbose` passed. The declared inventory and calculated character count both equal 28,080.
- `npm test -- --runInBand --runTestsByPath cli/src/commands/__tests__/openspec-module.integration.test.ts cli/src/commands/__tests__/gui.test.ts cli/src/commands/__tests__/gui-repo-filtering.test.ts` passed: 3 suites and 36 tests.
- `node cli/dist/cli.js catalog --output cli/MODULES.md --check` passed after catalog generation.
- `openspec validate restore-openspec-workflow-module --type change --strict --no-interactive` passed before archive.
- A fresh installed packed-consumer OpenSpec smoke check passed with the final 28,080-character count: packed discovery, CLI list, three CLI searches, validation, show for all 8 assets, GUI search and browsing, GUI link and unlink, and preservation of a sibling link and project settings.
- `node --check scripts/verify-gui-package.cjs` passed.
- `npm run verify:gui-package` built successfully but its broader packed GUI consumer process exceeded its 20-minute timeout. It ended with `ETIMEDOUT` and `SIGTERM`, without a test assertion failure. The focused installed-package OpenSpec smoke check above passed independently; the broader package matrix remains incomplete.
- `openspec archive restore-openspec-workflow-module --yes` archived the completed change as `2026-12-26-restore-openspec-workflow-module` and created the canonical `openspec/specs/workflows/openspec/spec.md`.
- `openspec validate workflows/openspec --type spec --strict --no-interactive` passed.
- `openspec validate --archived --strict --no-interactive` recognized this archive as complete. The repository-wide command exited 1 because the pre-existing `2026-12-19-add-scala-coding-standards` archive has 5 incomplete tasks (2 of 7 complete). A direct `openspec validate` by archived directory name is not supported for delta parsing after archival and reported no active deltas.

## Workflow follow-up

- Added only this archived change and task to `.augment/coordination.json`. Closed `bd-x0wd` through native Beads, refreshed the JSONL export through `bd export`, and completed `bd sync`.
- Stage only files for this change, preserve unrelated prompt edits, commit, rebase from the tracked remote, push, and verify the branch is up to date.
