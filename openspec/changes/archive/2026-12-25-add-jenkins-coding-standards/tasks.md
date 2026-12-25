# Tasks

## 1. Jenkins module content

- [x] 1.1 Add the project-agnostic Jenkins module manifest, metadata, README, version, changelog, sources, focused rules, and safe static examples; verify official links, complete file inventories, compatibility wording, and the module's no-em-dash constraint.
- [x] 1.2 Calculate the recursive character count with the canonical module helper, synchronize both metadata counts and README count, then verify `node cli/dist/cli.js validate coding-standards/jenkins` passes below the module limit.

## 2. Source integration and catalogs

- [x] 2.1 Add a focused Jest integration test for canonical discovery, metadata, Jenkins search terms and case variants, CLI show, GUI browsing, asset safety, malformed fixtures, repeat link and unlink, cancellation, and preservation of unrelated links; verify the focused test passes.
- [x] 2.2 Update the maintained module catalog, root module inventory, coding-standards index, terminal-manager inventory delta, and generated CLI catalog; verify the generated catalog with `node cli/dist/cli.js catalog --output cli/MODULES.md --check` and confirm every inventory names Jenkins once.

## 3. Installed package integration

- [x] 3.1 Extend `scripts/verify-gui-package.cjs` to assert Jenkins discovery, metadata, declared and packaged assets, search behavior, README and rule/example display, validation, and disposable link/unlink state preservation; verify `npm run verify:gui-package` passes against the built package consumer.

## 4. Coordination and final verification

- [x] 4.1 Track the change files and native Beads issue in `.augment/coordination.json` using repository synchronization commands; verify JSON validity and the Jenkins task's output file records.
- [x] 4.2 Run focused neighboring module regressions, build and lint, catalog check, strict OpenSpec validation, CLI/package checks, and an isolated TTY lifecycle when the environment supports it; record exact outcomes and any unrun Jenkins-specific behavior.

## Workflow follow-up

- Archive the completed OpenSpec change and verify the archived specifications.
- Close the native Beads issue and run `bd sync` after final verification.
- Commit and push only scoped Jenkins work after inspecting release automation and preserving unrelated staged, unstaged, untracked, and ignored work.

## Verification Record

- `npx jest cli/src/commands/__tests__/jenkins-module.integration.test.ts --runInBand`: 1 suite and 6 tests passed.
- Focused Jenkins, Flask, NestJS, and TypeScript regression run: 4 suites and 31 tests passed. The follow-up GUI, Next.js, and Jenkins run passed 3 suites and 45 tests.
- The earlier full `npx jest --runInBand` run passed 74 of 76 suites, with 942 tests passed, 8 failed, and 2 skipped. Its two failing suites exposed stale GUI mock metadata and an expectation that undeclared files were browseable. Both were corrected and the affected suites passed in the follow-up run. The full suite was not rerun after those corrections.
- `npm run verify:gui-package`: passed the fresh build and 497 installed-package checks on Node v24.14.1.
- `npm run lint`, generated catalog check, strict OpenSpec validation, and Jenkins module validation passed. The module validator reported advisory URL and rule-example heuristic warnings.
- A real TTY in a disposable consumer searched, linked, and unlinked Jenkins; the original Python link and custom settings remained intact.
- No live Jenkins controller, agent, Pipeline build, Jenkinsfile linter, or plugin compatibility check was run. The examples remain static and were not executed by Jenkins.
