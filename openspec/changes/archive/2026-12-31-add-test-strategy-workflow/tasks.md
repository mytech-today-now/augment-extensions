# Tasks

## 1. Module content and manifest

- [x] 1.1 Add the README, indexed rules, and fictional risk and ownership example; verify local links, required topics, illustrative labels, and zero em dash characters.
- [x] 1.2 Add the workflow manifest with exact file and GUI asset inventories; run module validation and confirm the recursive character count matches.

## 2. Source and packaged integration

- [x] 2.1 Add focused Jest coverage for discovery, search, show, validation, exact assets, malformed and missing inventory entries, GUI browsing, cancellation, link and unlink preservation; run the focused test.
- [x] 2.2 Extend the installed package verifier's expected inventory and consumer lifecycle assertions; run the configured package verification and record any failure at its exact scope. The full verifier reached an earlier Access Control assertion where `metadata.characterCount` was undefined while the manifest declared 48,524, before the test-strategy checks. A separate check against the installed tarball passed discovery, search, show, validation, GUI asset browsing, link, unlink, and preservation assertions for this module.

## 3. Catalog and coordination records

- [x] 3.1 Update the maintained README and root catalog, regenerate `cli/MODULES.md` with the canonical catalog command, and verify all three indexes contain the module.
- [x] 3.2 Add the new capability and module file ownership to the coordination manifest; parse it and confirm every module file maps to the intended workflow.

## 4. Final verification

- [x] 4.1 Run the focused test, build, applicable lint, strict OpenSpec validation, catalog freshness check, and packaged GUI verification; inspect the owned diff and preserve unrelated work. Build, focused Jest (4 tests), focused ESLint, module validation, strict OpenSpec validation, catalog freshness, and installed tarball consumer checks passed. The full package verifier stopped at the earlier Access Control metadata assertion described above. Manual interactive TTY behavior was not run.

## Workflow follow-up

- Archive the change after implementation and verification, then confirm the capability is present in the main spec set.
