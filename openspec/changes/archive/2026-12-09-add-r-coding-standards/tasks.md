# Tasks

## 1. Module content

- [x] 1.1 Add the R manifest, synchronized metadata, README, changelog, version, source references, eight focused rules, and six dependency-free examples. Verify the declared inventory exactly matches the files on disk.
- [x] 1.2 Add focused module tests for metadata, validation, project-agnostic scanning, search, static browsing, and link lifecycle.

## 2. CLI, GUI, and package integration

- [x] 2.1 Add `.R` and `.r` source scanning, exact R documentation hosts, context selection, and syntax display support where current code requires it. Add regression coverage for valid hosts, lookalikes, and unrelated search or mapping behavior.
- [x] 2.2 Extend installed-package verification to validate, discover, search, show, browse, link, and unlink the R module and preserve unrelated links. The packed consumer completed 278 checks.
- [x] 2.3 Update maintained catalogs, README inventory, coding-standards index, terminal-manager inventory, and LF attributes. Regenerate `cli/MODULES.md` through the supported command.

## 3. OpenSpec and coordination

- [x] 3.1 Add the R capability specification and update terminal-manager and automatic-module-context requirements for R behavior.
- [x] 3.2 Link the implementation and example-validation Beads tasks, affected files, specs, and applicable module-development rules in `.augment/coordination.json`.

## 4. Verification

- [x] 4.1 Run the focused R module integration test, related source-scanner and context-selection tests, build, lint, catalog check, OpenSpec validation, and `npm run verify:gui-package`. Record exact outcomes.
- [x] 4.2 `where.exe Rscript` found no installed runtime. Example execution was not run, and no runtime or packages were installed. Follow-up validation is tracked in `bd-36ge`.
- [x] 4.3 Review the final diff, exact module inventories and recursive count, no-em-dash constraint, repository status, and Beads status. Report the push result in the final handoff.

## Workflow follow-up

- Archive the completed change and validate its archived specifications.
- Close the Beads task and synchronize Beads after verification and commit.
