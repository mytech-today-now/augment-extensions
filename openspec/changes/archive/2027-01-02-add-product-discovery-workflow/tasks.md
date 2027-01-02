# Tasks

## 1. Module content and focused source coverage

- [x] 1.1 Add the module README, numbered rule index, and focused discovery rules; verify every required lifecycle topic and README/index link is present.
- [x] 1.2 Add the examples guide, reusable discovery brief and evidence log, and synthetic worked example; verify links resolve and the example labels its sources and limits as synthetic.
- [x] 1.3 Add `module.json` with the canonical workflow identity, complete `files` and `guiAssets`, and calculated character count; verify `augx validate workflows/product-discovery` passes.
- [x] 1.4 Add a focused CLI integration test for manifest validation, inventory, source-tree list/search/show, content links, GUI filtering and safe assets; verify the focused Jest test passes.

## 2. Catalog and installed-consumer integration

- [x] 2.1 Extend the installed-package verifier to check unique discovery, metadata, search, validation, asset reads, GUI browsing, link/unlink, and preservation of unrelated consumer state; verify those Product Discovery paths in a fresh packed consumer and record the broad verifier outcome.
- [x] 2.2 Add the module to the maintained README and `modules.md` catalogs and regenerate `cli/MODULES.md`; verify the documented workflow count and `augx catalog --output cli/MODULES.md --check` agree.
- [x] 2.3 Add OpenSpec and coordination relationships for `workflows/product-discovery` and `bd-j9yp`; verify both JSON records parse and point only to existing files.

## 3. Verification and closeout

- [x] 3.1 Run the focused module test, module validator, catalog check, build, relevant lint, strict OpenSpec validation, and installed-package checks; record each command and outcome in `bd-j9yp`.
- [x] 3.2 Review the final diff for scope, inventories, character count, internal links, punctuation constraints, and preservation of the four pre-existing untracked files; verify `git status` and the staged path list contain only this task's intended files.

## Workflow follow-up

- Archive the change after implementation and required verification are complete.
- Verify that the archived capability specification matches the implemented module.
- Close and synchronize `bd-j9yp` after the change is verified, then complete the repository's required push workflow.
