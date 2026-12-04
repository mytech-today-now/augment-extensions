# Tasks

## 1. Cordova module and focused regression coverage

- [x] 1.1 Add the Cordova module, LF attribute, synchronized manifests, README, changelog, seven focused rules, dated source references, example guide, and safe static examples; verify inventories, no-em-dash content, project-agnostic checks, and exact counts with the repository module helper.
- [x] 1.2 Add the Cordova CLI and GUI integration test for discovery, metadata, aliases, actual README/rule/example reads, link and unlink, cancellation, declined confirmation, invalid inputs, and preserved configuration; run the focused Jest test and module validator.

## 2. Installed package and catalogs

- [x] 2.1 Extend `scripts/verify-gui-package.cjs` with Cordova identity, metadata, source/package inventory, alias search, validation, and installed asset reads; run `npm run verify:gui-package` and inspect its exit code.
- [x] 2.2 Update `README.md`, `modules.md`, the coding-standards OpenSpec index, and the terminal-manager coding-standards list; generate and check `cli/MODULES.md` with the repository catalog command.

## 3. Coordination and integrated validation

- [x] 3.1 Link every affected file and the Cordova capability to Beads task `bd-gvb6` in `.augment/coordination.json`; verify the task and coordination inventories agree and unrelated records remain unchanged.
- [x] 3.2 Run Cordova-focused tests, module validation, catalog check, build, OpenSpec validation, and the installed package verifier; report the evidence boundaries for browser, native platform, simulator, and device behavior.
- [x] 3.3 Exercise `augx gui` with a disposable project when a real terminal is available; verify case-insensitive search, details, asset browsing, link and unlink refresh, and unchanged unrelated project state.

## Workflow follow-up

- Archive the change only after all tracked tasks are complete, then verify the archive and synced specs.
- Close and sync `bd-gvb6` after implementation and validation are complete.
- Commit only the Cordova task files, preserve the existing untracked `ai-prompts/aws.md`, `ai-prompts/azure.md`, and `ai-prompts/cordova.md`, then follow the repository's non-force Git pull and push workflow.
