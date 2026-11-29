# Jest module implementation and verification

Date: 2026-11-29. Native Beads implementation task: `bd-wxm4`.

Module implementation and its focused checks are verified. Overall acceptance remains BLOCKED on broader pre-existing test-harness failures, tracked by `bd-c932`, `bd-zqy2`, `bd-6xw8` and `bd-lo9e`. This report does not claim all repository gates pass.

## Outcome and design basis

Added one canonical module, `coding-standards/jest`, manifest name `jest-standards`, display name Jest Testing Standards, version 1.0.0. It has 21 files: five focused rules, twelve example assets, synchronized manifests, README and changelog. The final recursive character count is 41,220, calculated with the repository's actual `calculateModuleCharacterCount`, including self-referential declarations. Module-scoped LF attributes make the count reproducible.

The missing module was the discovery gap. A new canonical-discovery test failed before implementation with an empty result, then passed after adding the manifest. Existing recursive discovery, metadata search, Inquirer menus, contained asset browsing, scoped lifecycle services, export/mirror services and package inclusion already support the module. No production CLI source change, menu registry, dependency change, runner upgrade, global installation, workspace version change or npm publication was necessary. This additive module follows the existing terminal-manager specification and requires no architectural OpenSpec proposal.

Initial Git state was clean on `main`, four commits behind the locally recorded remote. `git pull --rebase` fast-forwarded before editing. Existing linked guidance and repository instructions were inspected. Native `bd` created and maintained the implementation issue; its generated JSONL export was never hand-edited. The coordination manifest records affected files and rules.

## Compatibility and content

Local resolved versions were Jest 29.7.0, ts-jest 29.4.15, TypeScript 5.9.3 and Vitest 4.1.12, running on Windows with Node v24.14.1. Augx retains its declared Node >=16.0.0 CLI contract. Example packages declare the narrower runtime ranges supported by their selected tooling, starting at Node 16.10. Guidance does not equate those example requirements with the CLI minimum.

JavaScript examples use untransformed CommonJS, integer-cent domain validation, injected async repository success/rejection, bounded fake timers, microtasks, cancellation and spy restoration. TypeScript uses an explicit ts-jest transform, CommonJS output, strict application/test checking, explicit Jest imports and a separate `tsc --noEmit` gate. A deliberate type error is required to fail. Example filenames/configurations keep them outside both host runners' default discovery.

Official versioned documentation was checked live and linked in the module: [Jest 29.7 setup](https://jestjs.io/docs/29.7/getting-started), [configuration](https://jestjs.io/docs/29.7/configuration), [ESM](https://jestjs.io/docs/29.7/ecmascript-modules), [mock/timer APIs](https://jestjs.io/docs/29.7/jest-object), [CLI](https://jestjs.io/docs/29.7/cli), [ts-jest 29.4 options](https://kulshekhar.github.io/ts-jest/docs/getting-started/options), and [Jest 30 migration](https://jestjs.io/docs/upgrading-to-jest30). ESM remains version-sensitive; executable ESM, DOM and framework variants are not claimed. Jest 30 migration notes are separate from the executable Jest 29 baseline.

## Changed surfaces

- `augment-extensions/coding-standards/jest/`: complete generic guidance, manifests, inventories and runnable private fixtures.
- `.gitattributes`: module-scoped LF checkout rule.
- `README.md`, `modules.md`: maintained module inventory and curated entry.
- `cli/MODULES.md`: regenerated through `augx catalog`, including totals.
- `cli/src/commands/__tests__/jest-module.integration.test.ts`: 23 behavior/contract checks using actual discovery, filesystem configuration, lifecycle services, disposable examples and npm artifact creation.
- `scripts/verify-gui-package.cjs`: extend existing fresh installed-consumer verification for Jest search, assets, exact counts, CLI/GUI lifecycle, exports and all four mirrors.
- `.augment/coordination.json`, native-generated `.beads/issues.jsonl`, this report: traceability and evidence.
- `docs/followups/jest-module-windows-validation.prompt.md`: bounded follow-up for the two existing Windows harness issues, refined using the [supplied template](https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md).
- `docs/followups/jest-module-posix-validation.prompt.md`: bounded, template-refined follow-up for existing POSIX path expectations and the checkout-local test configuration assumption.

## Acceptance matrix

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
|---|---|---|---|---|
| One canonical module, valid synchronized metadata and exact inventories/count | Real loader, validators and filesystem contract | Positive; malformed metadata negative | Exactly one ID, all 21 files, matching 41,220 counts, no language classification | PASS |
| JavaScript and TypeScript example behavior | Copied disposable fixtures with existing dependencies | Success, invalid input, rejected repository, timer cancellation, deliberate type error | 16 JavaScript plus 6 TypeScript tests pass; valid type check succeeds and invalid check fails | PASS on Node 24; examples and valid type check also PASS on Node 16.20.2 |
| CLI list/search/show/validate/link/list-linked/unlink | Source integration and installed consumer | Positive, repeated links and scoped persistence | Canonical ID and exact content; one record after repeated link; other records preserved | PASS on source and installed Node 24/16 consumers |
| GUI metadata, static README/rule/example assets and refreshed links | Injected real manager plus real TTY | Positive, cancellation, repeated actions and reopening | Accurate details, no execution/install/provider side effects, correct saved state | PASS on source, real TTY and installed Node 24/16 consumers |
| Configuration and containment boundaries | Real filesystem/lifecycle integration | Unknown selection, missing/traversing asset, malformed config, protected unlink | Recoverable diagnostics, no false success, byte-preserved rejected changes | PASS |
| Identity, filtering and scope | Real manager/lifecycle integration | Duplicate labels, mixed case, empty/no-result search, nested paths with spaces, pinned/unavailable records | Canonical selections and preservation of unrelated/custom state | PASS |
| Catalogs, npm inclusion, exports and mirrors | Generated catalog, actual npm pack, fresh installed consumer | Positive; hand-edited export negative | Shipped assets/counts; deterministic static exports; mirror cleanup | PASS on source and installed Node 24/16 consumers |
| Existing modules and terminal workflows | Full Jest/Vitest plus existing package harness | Regression and runtime compatibility | Required gates pass with explicit skips/platform limits | Jest PASS; full Vitest FAILED on tracked platform/harness issues |

## Verification command record

Commands ran in Windows PowerShell. Related read-only inspection commands are grouped. Commands below use the checkout-local compiled CLI rather than a global installation.

| Command or group | Observed result |
|---|---|
| `Get-Content` attached request, root/CLI AGENTS, README, module-development, VERSIONING, package/lock/config files, command help, coordination, Beads guide, terminal-manager spec and maintained peer modules; `rg` on modules, GUI, loader, counts, catalogs and tests | Established contracts before implementation. No existing canonical Jest module. `.github/workflows` is absent; no CI file there was claimed as checked successfully. |
| `git status --short --branch`, `git diff`, `git log`, `git stash list`; initial `git pull --rebase` | Clean initial checkout; fast-forwarded four commits; no initial stashes. |
| `Get-Command bd,augx,pnpm,node`; `bd list --all --title-contains jest --limit 20` | Native `bd.exe`; prior Jest task was prompt-only and closed. An initial unsupported `bd list --search` query was corrected using native help. |
| Repository `augx-judgments` skill and one `verify_chat({})` | Returned VERIFIED from the existing guided connection check. No provider call was made by Jest browsing/linking or module examples. |
| `node cli/dist/cli.js list --linked`; `show module coding-standards/typescript rules/testing.md`; `show --help`, `link --help`, `catalog --help` | Existing guidance, command grammar and catalog ownership verified. |
| `bd create`, `bd update bd-wxm4 --status in_progress`, `bd comments add` | Native tracking used throughout; no storage migration or legacy writer. |
| `node node_modules/jest/bin/jest.js --runInBand --runTestsByPath cli/src/commands/__tests__/jest-module.integration.test.ts` before implementation | Expected failure: canonical discovery returned no Jest module. |
| Same focused module command after implementation | 23 PASS, including the nested example runs and deliberate type-error rejection. Initial harness fixes are described below. |
| Focused Jest module command with `cli/src/commands/__tests__/gui.test.ts` and `gui-repo-filtering.test.ts` | Existing GUI suites passed. Initial new-suite failures were corrected; final full Jest also includes all three suites. |
| `npm run lint`; `npm run build`; `node --check scripts/verify-gui-package.cjs` | PASS. |
| `node cli/dist/cli.js validate coding-standards/jest` | Valid structure, category and documentation; matching counts. Six URL heuristic warnings identify official Jest/ts-jest documentation, not private/project-specific URLs. Shared heuristic unchanged. |
| `node cli/dist/cli.js catalog --output cli/MODULES.md`; same with `--check` | Catalog regenerated through its owning command; current after final count update. |
| Disposable fixture runs of existing local Jest with explicit fixture config, `--ci --runInBand`; `tsc --noEmit --project <fixture>/tsconfig.json` | JavaScript 16 PASS, TypeScript 6 PASS; type check PASS; intentional mismatch rejected with TS2322. No dependency installation or source fixture mutation. |
| Same disposable fixtures executed with existing Node 16.20.2 binary | JavaScript 16 PASS, TypeScript 6 PASS, valid type check PASS. Evidence: `test-artifacts/jest-examples-node16/verification.json`. |
| `node node_modules/vitest/vitest.mjs run tests/gui-integration.test.ts tests/gui-decision.test.ts` | Initially 75 PASS, one existing cross-platform count failure caused by 139 CRLF line endings in an LF-governed file. LF normalization produced no Git content diff. Serial full-suite result below supersedes this attempt. |
| `node node_modules/jest/bin/jest.js --runInBand` | 31 suites PASS, 396 tests PASS, one existing Swift compiler test SKIPPED because its toolchain is unavailable. Log: `test-artifacts/jest-full.log`. |
| `node node_modules/vitest/vitest.mjs run` | Interrupted after parallel execution produced subprocess timeouts and other failures. This attempt is not passing evidence. Repeated with one worker; result below. |
| `node node_modules/vitest/vitest.mjs run --maxWorkers=1` | Windows: 70 files PASS, two files FAIL; 1,115 tests PASS and two FAIL. Existing restricted file-symlink fixture EPERM and concurrent-delete EPERM are tracked as `bd-c932` and `bd-zqy2`. Log: `test-artifacts/jest-vitest-serial.log`. This full Windows gate is not green. |
| `node node_modules/vitest/vitest.mjs run tests/automatic-module-context.test.ts tests/unit/collections/delete.test.ts --maxWorkers=1` | 30 PASS; sole remaining failure is file-symlink creation EPERM. Concurrent deletion passes in isolation; repeatability remains unresolved. Log: `test-artifacts/jest-vitest-platform-recheck.log`. |
| Ubuntu Node 24.14.1 isolated snapshot: `npm ci --ignore-scripts --no-audit --no-fund --offline=false`, `npm run build`, `node node_modules/vitest/vitest.mjs run --maxWorkers=1` | Install/build PASS. Full Vitest: 70 files PASS, two FAIL; 1,050 tests PASS, 63 platform SKIPS, four FAIL. Three host-dependent path assertions are already tracked by `bd-6xw8`; missing ignored checkout configuration in an agent-engineering test is tracked by new `bd-lo9e`. No production code or assertion changed. Log: `test-artifacts/jest-linux-vitest.log`. |
| Final focused module command after narrowing example package engine ranges | 23 PASS. Final count 41,220 and all examples rechecked. Log: `test-artifacts/jest-module-final.log`. |
| Final portable-npm module command on Windows and fresh Ubuntu snapshot | 23 PASS on each platform, including copied JS/TS examples, negative type check, real lifecycle and npm artifact inclusion. Logs: `test-artifacts/jest-module-portable.log`, `jest-linux-module.log`. Final Windows lint also PASS. |
| Fresh Ubuntu snapshot with explicit empty snapshot-only project config: `node node_modules/vitest/vitest.mjs run tests/agent-engineering.test.ts tests/automatic-module-context.test.ts tests/unit/collections/delete.test.ts --maxWorkers=1` | Three files and 64 tests PASS, including actual escaping file-symlink rejection. This proves the affected Linux behavior; it does not resolve Windows permission/deletion repeatability or the full-suite POSIX expectation failures. Log: `test-artifacts/jest-linux-affected.log`. |
| Actual `npm pack --json --ignore-scripts --pack-destination test-artifacts` and per-test disposable `npm pack` | Tarballs created; every declared Jest asset included. No package publication. Final installed-consumer evidence below identifies the final tarball. |
| `node scripts/verify-gui-package.cjs test-artifacts/jest-2026-11-29/mytechtoday-augment-extensions-3.6.1.tgz <existing-node16.exe>` | PASS from a fresh install outside the source tree: 67 checks on Node 24.14.1 and 66 checks on Node 16.20.2. Includes actual CLI discovery/search/show/validation/link/linked/unlink, injected installed GUI sessions, persisted reopen state, all 21 Jest assets/counts, deterministic exports, all four mirrors and cleanup. |
| `git diff --check` | PASS during implementation; repeated before commit. |

## Corrections established during verification

- The loader exposes top-level example entries, while metadata inventories describe recursive files. The inventory assertion now compares metadata with the actual recursive disk inventory; production discovery needed no change.
- Jest 29's CommonJS wrapper already declares `jest`. A destructured `const jest` caused a real syntax failure. Runnable CommonJS examples now import it as `jestApi`; their documented rule snippet explains the binding. The corrected examples pass on both tested runtimes.
- Dependency-protected unlink correctly emits diagnostics. The negative harness now expects those diagnostics and checks zero successes plus unchanged bytes.
- The package verifier initially assumed `mirrors` survives empty cleanup. Existing cleanup removes the empty map. The assertion now accepts absent `mirrors` while still rejecting retained Jest entries.
- The new artifact test now checks both Windows and Unix Node/npm installation layouts, avoiding the Windows-only path used by an older peer test.
- Initial Linux snapshot patch application failed because of differing line endings. A fresh snapshot used an explicit changed-file inventory and copied the new module/test. A later attempt to reuse the temporary Linux directory found it unavailable; the focused check was rerun in a fresh isolated snapshot. These setup failures are not passing evidence.
- A test-created prerelease fixture was removed by its existing test cleanup. An attempted recursive shell cleanup was rejected by automatic approval review; no rejected deletion ran and no further cleanup workaround was needed.

## Real terminal evidence

An actual pseudo-terminal reported `stdin.isTTY: true`, `stdout.isTTY: true`, 80 columns and 24 rows. Ran `node cli/dist/cli.js gui --project <isolated-terminal-project>` through the real Inquirer prompt implementation. Sent keyboard input, not injected prompt answers.

Observed mixed-case `jEsT-StAnDaRdS` search returning exactly the canonical Jest result; opened details and read `examples/javascript/cart.cjs`; selected with Space and declined confirmation; used `a` to select and confirmed a successful link; saw linked version 1.0.0 immediately; used `i` to invert the linked checkbox, confirmed unlink and saw `(not linked)` immediately; used Back, Keyboard Help and Exit. Up/Down, Space, Enter, `a` and `i` were exercised. Final on-disk configuration retained only the original pinned TypeScript 0.8.0 record and custom setting.

This is automated interaction with a real TTY. It is separate from injected manager tests and is not a claim of human manual terminal review. No browser screenshot was used as terminal evidence.

## Packed artifact evidence

Final tarball: `test-artifacts/jest-2026-11-29/mytechtoday-augment-extensions-3.6.1.tgz`. It includes all 21 declared Jest assets and the built manager. SHA-256: `1f0a2da2ebb64997c4ca04d12258fc756cf70ec68aca9743d9d8c54792b007d8`.

Fresh installation root: `C:\Users\kyle_\AppData\Local\Temp\augx GUI package PjyHdK\node_modules\@mytechtoday\augment-extensions`. Distinct sibling consumer directories `project unicod\u00e9 0` and `project unicod\u00e9 1` exercised Node 24 and Node 16 independently. Their compiled imports and discovered assets resolve within the installed package, outside the source checkout. Installation used the existing verifier's local-prefix npm install with lifecycle scripts disabled. Neither a global package nor the registry package was modified.

Detailed receipts: the workspace's `verification.json`, `test-artifacts/jest-2026-11-29/pack.json` and `installed-consumer.log`. The verification counts are 67 on Node 24.14.1 and 66 on Node 16.20.2; the optional offline decision example check accounts for the runtime difference. All Jest checks run on both.

## Remaining limits and rollback

Human manual terminal review, macOS execution, native ESM, DOM/browser/framework combinations and a Jest 30 runtime were NOT RUN and remain NOT VERIFIED. They are not the supplied executable baseline. Full host suites run on Node 24; Node 16 evidence covers the packaged CLI and the isolated module examples as recorded above. No Jest-specific test is skipped. The full Windows Vitest gate remains failed on the two existing platform/harness issues; neither test nor host security settings were changed to conceal them. Existing follow-ups `bd-c932` and `bd-zqy2` retain those unresolved requirements.

The full Linux Vitest gate also remains failed on its three existing POSIX path expectations (`bd-6xw8`) and the checkout-local test-fixture assumption (`bd-lo9e`). The latter can be satisfied for isolated verification with an explicit empty snapshot-only configuration; the test's fresh-checkout independence remains a follow-up. Broad validation is not represented as entirely green. All follow-up prompts are self-contained and were refined once against the supplied template; no speculative recursive follow-up generation was performed.

Consumer rollback is `augx unlink coding-standards/jest`. Existing ownership protections retain hand-edited mirror targets with diagnostics. For source rollback, revert the focused implementation commit and regenerate `cli/MODULES.md`; retain unrelated modules, native Beads history, consumer data and existing configuration. No installed Jest dependency, project test script or provider setup needs reversal because guidance linking changes none of them.

## Repository handoff

Implementation commit: `c5611cf` (`feat(jest): add complete guidance module and verify integration (bd-wxm4)`). Native task `bd-wxm4` remains `blocked` with four explicit follow-up dependencies. This status preserves the unmet broader-gate acceptance criterion while making the verified module available. Native `bd sync` completed successfully; the generated export was refreshed with `bd export --all -o .beads/issues.jsonl`.

The original project still has its 13 linked records. No original stash existed or was created. Final count/canonical identity checks, staged added-line punctuation scan, new-file punctuation scan, catalog check and `git diff --cached --check` pass. A trailing blank line in the new test was removed during staged review.

The first post-commit `git pull --rebase` refused because the native commit hook refreshed `.beads/issues.jsonl` after staging. No stash, discard or force operation was used. The current generated snapshot and this handoff are committed before repeating `git pull --rebase`, `bd sync`, `git push`, remote-ref comparison and clean-status verification. Their final observed outcome and delivered revision are recorded in the session's final response.
