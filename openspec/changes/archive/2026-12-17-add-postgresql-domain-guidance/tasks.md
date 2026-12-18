# Tasks

## 1. Create the PostgreSQL module

- [x] 1.1 Add the module manifests, README, changelog, version file, rules, static examples, official source references, and LF line-ending rule; verify the canonical module validates with a complete inventory and exact recursive character count.
- [x] 1.2 Add focused CLI and GUI integration tests for discovery, aliases, show and validate behavior, static assets, invalid or missing assets, cancel, link, unlink, and preservation of sibling configuration; verify the focused Jest suite passes.

## 2. Integrate catalogs and installed consumers

- [x] 2.1 Add `domain-rules/postgresql` and PostgreSQL alias expectations to the installed GUI package verifier; verify a clean packaged consumer discovers the module, reads its assets, and completes the generic GUI lifecycle checks.
- [x] 2.2 Update curated and generated module catalogs; verify `node cli/dist/cli.js catalog --output cli/MODULES.md --check` passes.
- [x] 2.3 Register the capability, Beads task, and created files in the coordination manifest; verify the JSON parses and all module assets and tests are associated with the canonical capability.

## 3. Verify and finalize

- [x] 3.1 Run focused module validation, source CLI/GUI tests, catalog check, build, strict OpenSpec validation, and installed-package verification; record exact results and any skipped checks.
- [x] 3.2 Sync the completed capability specification and archive the OpenSpec change; verify the archived artifacts and final coordination status.
