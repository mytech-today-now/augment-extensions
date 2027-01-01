# Tasks

## 1. Module guidance

- [x] 1.1 Add the README, rule index, seven ordered review rules, example index, and synthetic test-review example; verify required review topics, local links, project-policy boundaries, and no em dash characters.
- [x] 1.2 Add `module.json` with the complete file and GUI asset inventories; run `node cli/dist/cli.js validate workflows/test-review` and confirm the manifest and README character counts match the module helper.

## 2. Source CLI and GUI integration

- [x] 2.1 Add focused Jest coverage for canonical discovery, metadata, search, list, show, validation, file and GUI asset parity, content requirements, and generic GUI browse/link/unlink preservation; run the focused integration test.
- [x] 2.2 Verify invalid manifest, missing file, and unsafe or undeclared GUI asset handling with existing validators; ensure unrelated modules remain discoverable and unrelated search terms do not select Test Review.

## 3. Installed package and catalogs

- [x] 3.1 Add the module and consumer lifecycle checks to the installed-package verifier; run `npm run verify:gui-package` and record any failure at the exact failing check.
  - Full verifier result: it exited 1 at the installed consumer link step for `coding-standards/python-ml-ai`, reporting that it could not save `.augment/extensions.json` and preserved the previous configuration. The verifier stopped before reaching the Test Review block.
  - Targeted installed-package smoke passed for Test Review validate, list, search, show, link, and unlink. Unlink restored the pre-existing consumer configuration and handwritten rule.
- [x] 3.2 Update the maintained README and curated module index, regenerate `cli/MODULES.md` with `node cli/dist/cli.js catalog --output cli/MODULES.md`, update module totals, and verify catalog freshness and counts.

## 4. Coordination and final validation

- [x] 4.1 Link the OpenSpec capability, Beads task, and affected files in `.augment/coordination.json`; parse the manifest and confirm existing records remain intact.
- [x] 4.2 Run strict OpenSpec validation and the applicable focused checks, inspect the owned diff for scope errors and em dash characters, and report any package, manual GUI, or other verification limitation precisely.

## Workflow follow-up

- Archive the change after implementation and required validation are complete, then verify that `workflows/test-review` is present in the canonical spec set.
