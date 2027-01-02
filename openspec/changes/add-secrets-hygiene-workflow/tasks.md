# Tasks

## 1. Module guidance and source integration

- [x] 1.1 Add the module README, indexed lifecycle rules, and clearly synthetic examples; verify lifecycle coverage, internal links, secret-free examples, and the absence of em dash characters in the focused source integration test.
- [x] 1.2 Add a valid manifest with complete `files` and `guiAssets` inventories and the recursive character count; verify metadata, contained assets, and `node cli/dist/cli.js validate workflows/secrets-hygiene --verbose`.
- [x] 1.3 Add focused CLI and GUI integration coverage for unique discovery, search, show, validation, static asset browsing, reversible workflow linking, and preservation of unrelated consumer state; run the focused Jest test.

## 2. Catalog and installed-package integration

- [x] 2.1 Update maintained README and curated catalog entries plus the module-scoped LF rule; regenerate `cli/MODULES.md` with the supported catalog command and verify freshness and one canonical catalog entry.
- [ ] 2.2 Extend the installed-package verifier for the module inventory, metadata, search, validation, and readable GUI assets; run `pnpm run verify:gui-package -- --offline` and record its exact outcome.

## 3. Coordination and acceptance evidence

- [x] 3.1 Create or reuse the native Beads task, associate it with the capability and output files in coordination, and verify the task and OpenSpec records without hand-editing `.beads/issues.jsonl`.
- [ ] 3.2 Run the focused integration test, relevant CLI build and lint checks, CLI discovery and validation commands, catalog check, installed-package verifier, and strict OpenSpec validation; record exact outcomes and any unverified TTY behavior.

## Workflow follow-up

- Archive this OpenSpec change after implementation and required validation are complete, then validate and inspect the archived capability spec.
- Follow repository session-completion instructions for synchronization, commit, push, and remote status while preserving every unrelated staged, unstaged, untracked, and ignored file.
