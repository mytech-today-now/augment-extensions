# Tasks

## 1. Module guidance and contract

- [x] 1.1 Write the overview, organized rules, and synthetic policy record; verify all required coverage topics, internal links, and illustrative-value labels in the focused module test.
- [x] 1.2 Add the complete manifest inventory and contained GUI asset list; verify module structure, documentation, and recursive character count with the focused test and `node cli/dist/cli.js validate workflows/coverage-enforcement`.

## 2. Source discovery and catalogs

- [x] 2.1 Add behavior-focused source tests for module validation, content, CLI discovery and search/show/link/unlink, and generic GUI search, asset browsing, and safe linking; run `npm run test:vitest -- tests/coverage-enforcement-module.test.ts`.
- [x] 2.2 Update the maintained module index and LF rule for the module, then regenerate the CLI catalog; run the catalog check and inspect only the task-owned catalog diff.

## 3. Packaged consumer and coordination

- [x] 3.1 Extend the installed-package verifier for module inventory, validation, search, all declared assets, and generic GUI link/unlink; run `npm run verify:gui-package`. The wrapper exited with `null !== 0` during npm installation; the extracted 3.10.18 tarball was separately checked for every declared asset and exercised through packaged CLI and generic GUI consumer flows with repository dependencies.
- [x] 3.2 Record the capability, Beads task, affected files, and applied rules in coordination; verify coordination JSON and OpenSpec change validation.

## 4. Verification and closeout

- [x] 4.1 Run the focused module and relevant integration checks, report skipped or failed checks accurately, and record final evidence on the Beads task.

## Workflow follow-up

- Archive the OpenSpec change after implementation and required validation are complete, then verify the archived specification.
- Follow the repository's session-completion instructions to sync Beads, commit and push the completed changes, and verify the resulting remote status.
