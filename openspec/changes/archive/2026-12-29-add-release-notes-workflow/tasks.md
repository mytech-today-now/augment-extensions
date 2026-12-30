# Tasks

## 1. Add the static module

- [x] 1.1 Add the module README, numbered rules, and fictional success and blocked examples; verify the required topics, internal links, policy boundaries, and no-em-dash rule in the focused source test.
- [x] 1.2 Add the manifest with complete `files` and `guiAssets` inventories, stable LF line endings, and an accurate recursive character count; verify with `node cli/dist/cli.js validate workflows/release-notes`.

## 2. Integrate source and packaged discovery

- [x] 2.1 Add source-level coverage for canonical discovery, metadata validation, search, show, safe asset browsing, GUI linking and unlinking, and preservation of unrelated project configuration; run `npm run test:vitest -- tests/release-notes-module.test.ts`.
- [x] 2.2 Extend installed-package verification for the module manifest, assets, search, show, browse, link, and unlink paths; run `npm run verify:gui-package` and directly verify the installed release-notes package.
- [x] 2.3 Update the maintained README and root module catalog, then generate the CLI catalog with `node cli/dist/cli.js catalog --output cli/MODULES.md`; verify with `node cli/dist/cli.js catalog --output cli/MODULES.md --check`.

## 3. Verify the complete change

- [x] 3.1 Build and run the focused source and installed-package checks; verify `augx list`, relevant searches, `augx show workflows/release-notes`, and GUI browse and link behavior through the existing interactive flow.
- [x] 3.2 Run strict OpenSpec validation, confirm every declared path and character count, review the complete diff for unrelated changes, and run `git diff --check`.

## Verification notes

The focused source tests and targeted installed-package verification passed. `npm run verify:gui-package` built successfully on both attempts but exited during existing Ansible and C# GUI link scenarios because the temporary consumer could not save `.augment/extensions.json`; those failures occurred before the release-notes package assertions. The direct installed-package check covered the release-notes package assertions, all declared GUI assets, cancel/link/unlink transitions, and preservation of unrelated project data. Repository-wide `git diff --check` reports trailing whitespace in the pre-existing `ai-prompts/add-stuff-prompts.txt`; that user-owned file remains untouched and excluded from the implementation commit.

## Workflow follow-up

- Archive the change with the configured OpenSpec CLI after implementation and required verification pass, then validate the archived result.
- Close the related Beads task with its evidence and synchronize Beads using the repository's configured remote.
- Follow the repository's session-completion workflow for source commit and remote delivery while preserving pre-existing changes.
