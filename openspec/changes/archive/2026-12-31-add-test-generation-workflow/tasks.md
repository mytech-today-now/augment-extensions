# Tasks

## 1. Static guidance module

- [x] 1.1 Add the README, ordered rules, examples index, and a fictional coverage-matrix example covering unit, integration, and property-based cases.
- [x] 1.2 Add complete manifest metadata, file and GUI asset inventories, search tags, and the canonical self-inclusive character count; verify with augx validate workflows/test-generation.
- [x] 1.3 Validate module structure, documentation links, project-agnostic content, illustrative labeling, required test-generation guidance, and absence of em dash characters with augx validate plus the local content/link scan.

## 2. Generic CLI and GUI integration

- [x] 2.1 Add focused source integration coverage for metadata, file and asset inventories, character count, discovery, search, show, validation, and invalid assets; focused Jest suite passes (4 tests).
- [x] 2.2 Verify generic GUI browsing of all declared assets and link or unlink behavior while preserving consumer files; covered by the passing focused Jest suite.
- [x] 2.3 Extend installed-package verification to prove the packed consumer discovers, searches, validates, browses, links, and unlinks the module and its assets; the focused installed-package check passed against the packed consumer.

## 3. Catalogs and coordination

- [x] 3.1 Update the maintained root README inventory and module catalog, then regenerate cli/MODULES.md with the existing generator; catalog freshness check passes.
- [x] 3.2 Create and track bd-up93 through the native CLI and add task-owned OpenSpec, task, rule, and file mappings to coordination data.

## 4. Verification and closeout

- [x] 4.1 Run focused integration tests, build, catalog checks, strict OpenSpec validation, and the documented GUI package verifier; focused Jest passes 4/4, build/catalog/strict OpenSpec/module validation pass, and the installed package's test-generation discovery/search/validate/browse/link/unlink check passes. Full `npm run verify:gui-package` runs fail before test-generation in pre-existing fixtures: the original checkout's design-debt GUI fixture fails, while the task-only branch's offline fixture reports expected 48524 but got undefined.
- [x] 4.2 Confirm acceptance criteria against the implementation, archive the completed OpenSpec change, and verify its canonical spec.
- [ ] 4.3 Close and synchronize the Beads task, then complete repository closeout without staging or pushing unrelated work.
