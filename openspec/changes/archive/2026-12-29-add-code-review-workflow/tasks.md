# Tasks

## 1. Create the static workflow module

- [x] 1.1 Add the README, ordered rule index, review preparation and policy discovery guidance, safe AI review guidance, risk-based review areas, finding and evidence guidance, human validation, and current follow-up; verify the rules are linked from the README, cover the spec, and contain no em dash characters.
- [x] 1.2 Add one internally consistent synthetic review record and the `workflows/code-review` manifest with useful tags plus complete `files` and `guiAssets`; verify every declared file exists and `node cli/dist/cli.js validate workflows/code-review` reports valid structure and character count.

## 2. Verify source CLI and GUI integration

- [x] 2.1 Extend source GUI integration coverage for canonical discovery, validation, review-specific search, details, browsing every declared asset, and reversible link/unlink while preserving unrelated project state; verify with `npx vitest run tests/gui-integration.test.ts`.

## 3. Integrate maintained catalogs and packaged use

- [x] 3.1 Add the module to the maintained README and `modules.md` inventories and regenerate `cli/MODULES.md`; verify the generated catalog with `node cli/dist/cli.js catalog --output cli/MODULES.md --check`.
- [x] 3.2 Extend the package verifier's explicit expected modules and installed-consumer checks for manifest, search, show, GUI assets, link/unlink, and preserved user files; verify with `npm run verify:gui-package`.

## 4. Verify and close the change

- [x] 4.1 Run strict OpenSpec change validation and `git diff --check`, review task-owned diffs, and record actual pass, fail, or unavailable outcomes before closeout.

## Workflow follow-up

- Archive the completed OpenSpec change with the configured OpenSpec CLI after all tracked tasks pass.
- Update the Beads issue's specification reference to `workflows/code-review`, then close and synchronize it after acceptance evidence is complete.
- Update the coordination manifest with the canonical spec, closed Beads task, and task-owned files using repository conventions.
- Complete the repository session-completion and remote synchronization workflow while preserving pre-existing user work.
