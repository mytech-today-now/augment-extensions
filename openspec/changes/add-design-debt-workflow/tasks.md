# Tasks

## 1. Specification and task tracking

- [x] 1.1 Review for duplicate OpenSpec and Beads records, then create the active Beads task and coordination links.
- [x] 1.2 Validate this change before implementing the module.

## 2. Static workflow module

- [x] 2.1 Add the manifest, overview, indexed actionable rules, record template, and synthetic examples.
- [x] 2.2 Validate module metadata, inventory, links, project-agnostic language, no-em-dash rule, and recursive character count.

## 3. CLI, GUI, and distribution evidence

- [x] 3.1 Add focused CLI and GUI integration coverage for discovery, search, show, browse, link/unlink, and preservation of unrelated config.
- [x] 3.2 Extend installed-package verification and curated/generated catalogs for the module.
- [x] 3.3 Run focused tests, package verification, catalog check, build, and OpenSpec validation; record any unavailable manual TTY check.

Verification note: the focused design-debt integration test, build, lint, catalog freshness check, module validation, and strict OpenSpec validation passed. The installed-package verifier reached and passed the design-debt checks, then failed in the separate `workflows/test-strategy` GUI fixture with asset/menu diagnostics. Manual interactive TTY verification was not performed; see the final report for smoke steps.

## 4. Closeout

- [ ] 4.1 Archive the validated OpenSpec change and update coordination paths.
- [ ] 4.2 Close and synchronize the Beads task, then confirm only task-owned changes are committed and pushed.

Closeout note: Beads synchronization completed, but the Beads task remains in progress. The shared checkout contains unrelated changes in the same catalogs, README, coordination manifest, package verifier, and generated Beads export. No task-only commit was prepared or pushed because safely separating those changes requires preserving the overlapping work. The OpenSpec archive command refused to proceed with these closeout tasks incomplete.
