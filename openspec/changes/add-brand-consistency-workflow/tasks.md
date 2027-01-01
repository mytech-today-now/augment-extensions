# Tasks

## 1. Module guidance and contract

- [x] 1.1 Add the README, indexed lifecycle rules, and fictional templates and examples; verify local references, the requested guidance topics, project-policy boundaries, and absence of em dash characters.
- [x] 1.2 Add `module.json` with complete `files` and safe `guiAssets` inventories; verify metadata, file parity, validation, and matching README and manifest character counts.

## 2. Source CLI and GUI behavior

- [x] 2.1 Add focused Jest integration coverage for canonical discovery, specific search terms, list/search/show, validation, GUI workflow search and browsing, and link/unlink state preservation; run the focused test.
- [x] 2.2 Cover invalid manifest fields and unsafe, missing, or undeclared assets using the existing validators; confirm unrelated modules remain discoverable and are not selected by brand-specific terms.

## 3. Package and documentation integration

- [x] 3.1 Add the module ID and declared asset checks to the installed-package verifier; run the offline GUI package verification and record its result.
- [x] 3.2 Update the maintained README inventory, `modules.md`, `cli/MODULES.md`, and `docs/marketing/names.txt`; verify the target entry and catalog freshness without replacing unrelated in-progress entries.

## 4. Coordination and final validation

- [x] 4.1 Link this capability, the native Beads task, and affected files in `.augment/coordination.json`; verify the target records and preserve existing coordination entries.
- [ ] 4.2 Run the module validator, focused regression test, package verifier, and strict OpenSpec validation; inspect the owned diff, declared paths, and written content for scope errors and em dash characters.

### Verification note

The installed brand-consistency package checks passed for canonical discovery, four specific searches, validation, all 12 declared GUI assets, and CLI link/unlink state preservation. The full `npm run verify:gui-package -- --offline` run built and packed the current source but timed out in its consumer process with `spawnSync ETIMEDOUT`; final full-suite validation remains open.

## Workflow follow-up

- Archive the change after implementation and validation tasks are complete, then verify the archived change and canonical capability spec.
