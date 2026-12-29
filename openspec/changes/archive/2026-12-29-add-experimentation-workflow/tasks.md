# Tasks

## 1. Create the static module

- [x] 1.1 Add the module README, rule index, focused lifecycle rules, examples index, and synthetic end-to-end example; review for required lifecycle coverage, internal links, illustrative labels, and absence of provider or live-user dependencies.
- [x] 1.2 Add the canonical manifest with contained file and GUI asset inventories and an accurate character count; verify using `node cli/dist/cli.js validate workflows/experimentation`.

## 2. Integrate discovery and packaged use

- [x] 2.1 Add focused source-level coverage for canonical discovery, validation, search, safe browsing, and standard link/unlink behavior; verify using `npx vitest run tests/experimentation-module.test.ts`.
- [x] 2.2 Extend packaged-consumer verification and update the generated and curated catalogs; verify using `node cli/dist/cli.js catalog --output cli/MODULES.md --check` and the focused catalog and package checks.

## 3. Verify the complete change

- [x] 3.1 Build and run focused tests, then run `npm run verify:gui-package` to confirm the installed consumer can discover, show, browse, link, and unlink the module.
- [x] 3.2 Run strict OpenSpec validation and `git diff --check`; record any unavailable checks and confirm no unrelated user changes were included.

## Workflow follow-up

- Update coordination and close the Beads task after the implementation and verification evidence is recorded.
- Archive this change through the configured OpenSpec command after required tasks pass.
- Synchronize tracked changes and follow the repository session-completion workflow while preserving pre-existing work.
