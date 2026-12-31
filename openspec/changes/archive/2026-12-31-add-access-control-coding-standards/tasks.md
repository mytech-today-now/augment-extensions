# Tasks

## 1. Author the module

- [x] 1.1 Create the versioned module manifest, metadata, README, rules, examples, source list, and changelog; verify every declared file exists and the canonical character count matches.
- [x] 1.2 Review the rules, examples, sources, and local links against the capability spec; verify each requested authorization topic, allowed and denied cases, source scope, and the no-em-dash constraint.

## 2. Integrate with module discovery and catalogs

- [x] 2.1 Add a focused module integration test for discovery, metadata validation, CLI list/search/show/validate, GUI detail and asset browsing, link/unlink, unsafe and undeclared paths, optional metadata, nested assets, unknown requests, and preservation of consumer configuration; run the focused Jest test.
- [x] 2.2 Update the maintained README and module catalog, regenerate `cli/MODULES.md` with the supported catalog command, and verify generated catalog output matches discovery.
- [x] 2.3 Add the module to the installed GUI package verifier inventory and run `npm run verify:gui-package` to prove packaged discovery, search, browse, and link behavior.

## 3. Record the capability and verify the whole change

- [x] 3.1 Add the canonical OpenSpec capability and index entry, record the spec, Beads task, and affected files in coordination, and verify `openspec validate --strict` plus the Beads task links.
- [x] 3.2 Review the task-scoped diff and run the focused tests, module validation, catalog check, build, and applicable lint and package checks; report any skipped or failed check accurately.

## Verification notes

- The focused Jest integration test passed all 4 tests. The module validator, catalog check, build, lint, strict OpenSpec validation, task-scoped `git diff --check`, canonical spec, index entry, and Beads links passed. The validator reported recommendation warnings for a NIST source URL and six rule files without inline examples.
- The workspace-wide `git diff --check` reports trailing whitespace in unrelated additions to `ai-prompts/add-stuff-prompts.txt`; that file is outside this change.
- A focused installed-package check passed for all 16 declared assets, CLI discovery and commands, generic GUI browsing, case-insensitive search, cancellation, link and unlink, and preservation of sibling consumer configuration.
- `npm run verify:gui-package` failed before its Access Control package assertions. The existing automatic-context case for `Review scripts/maintenance.fsx input handling.` omitted `coding-standards/fsharp`. Repeating that packaged prompt with and without Access Control produced the same omission.
- The complete installed GUI package run therefore remains failed at that independent F# assertion, although the focused installed-package Access Control paths passed.

## Workflow follow-up

- Archived as `2026-12-31-add-access-control-coding-standards` after implementation and verification.
- Close and sync the Beads task after the tracked work is complete.
- Follow the repository landing-the-plane synchronization, commit, and push steps while preserving pre-existing work.
