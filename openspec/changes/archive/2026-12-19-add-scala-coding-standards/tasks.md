# Tasks

## 1. Scala module content and focused coverage

- [x] 1.1 Add the complete version-aware Scala module with synchronized manifests, source references, rules, examples, and LF attributes; verify exact inventories and canonical character counts. Scala compilation is unavailable because `scala`, `scalac`, `sbt`, `scala-cli`, and `cs` are not installed.
- [x] 1.2 Add an integration test for Scala metadata, CLI list/search/show/validate, static GUI browse, invalid assets and selections, repeated link/unlink, and preservation of unrelated configuration; run the focused Jest test.

## 2. Installed package and maintained catalogs

- [x] 2.1 Add Scala to the packaged GUI verifier's expected and coding-standards inventories and assert the packed module assets; run `npm run verify:gui-package` from a fresh consumer outside the source checkout.
- [x] 2.2 Regenerate `cli/MODULES.md` with the canonical catalog command and update the curated module indexes and README inventory; run `node cli/dist/cli.js catalog --output cli/MODULES.md --check` and verify every index contains the canonical ID once.

## 3. Specification and coordination

- [x] 3.1 Update the coding-standards index and coordination manifest for `coding-standards/scala`, `terminal-manager`, `bd-zrc1`, and only the Scala files created or changed; verify JSON parsing and preservation of pre-existing entries.
- [x] 3.2 Validate the archived change and specs with strict OpenSpec commands. The requested name-scoped command `openspec validate add-scala-coding-standards --strict` returns `unknown_item` because the installed CLI only selects active changes by name. Validate the archived task with `openspec validate --archived --strict --no-interactive` and main specs with `openspec validate --specs --strict`.

## 4. Integrated verification

- [x] 4.1 Run the focused Scala integration test, relevant GUI regressions, build, lint, catalog check, packed GUI package verification, Scala module validation, and final no-em-dash and diff checks; report each result and any unavailable Scala compiler check.

## Workflow closeout

The change was already archived before this follow-up. The installed OpenSpec CLI has no reopen or continuation command, so the archive path remains unchanged. The archived checklist was reconciled after verification, and strict archived validation confirms it is complete.

`bd-zrc1` remains closed with no dependencies. `bd sync` completed, and only the Scala task-record change is included in this follow-up.
