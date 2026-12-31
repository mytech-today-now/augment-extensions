# Tasks

## 1. Write the static authorization workflow

- [x] 1.1 Add the README, five lifecycle rules, authoritative source list, and clearly synthetic review example; verify each lifecycle stage and the static-guidance limits in the focused module integration test.

## 2. Define and catalog the module

- [x] 2.1 Add `module.json` with the canonical workflow ID, project-agnostic metadata, complete file inventory, and GUI assets; verify its validators, contained paths, and character count through the focused integration test and `augx validate workflows/access-control-review`.
- [x] 2.2 Update the maintained catalogs and coordination manifest; verify the generated catalog with `node cli/dist/cli.js catalog --output cli/MODULES.md --check` and verify the spec/task/file map parses correctly.

## 3. Verify CLI and generic GUI behavior

- [x] 3.1 Add focused integration coverage for canonical discovery, search, list, show, validate, documentation, project-agnostic rules, safe asset handling, synthetic lifecycle coverage, and catalog synchronization; run the focused Jest test.
- [x] 3.2 Exercise GUI detail search, every declared asset, link, and unlink in a disposable project; verify malformed and unsafe asset metadata is filtered, unrelated configuration remains unchanged, and browsing spawns no external process.

## 4. Run change-level validation

- [x] 4.1 Run strict OpenSpec validation and the focused module, CLI validation, catalog, and build checks; record outcomes accurately and keep unrelated dirty work untouched.

## Workflow follow-up

- Archive the change through the configured OpenSpec CLI after implementation and validation are complete.
- Close the Beads task and run the repository's required Beads synchronization after verification.
