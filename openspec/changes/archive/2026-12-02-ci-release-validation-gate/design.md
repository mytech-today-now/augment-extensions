# Design

## Context

The repository uses `package-lock.json`; `verify:dist` already runs lint, builds the CLI, and checks a packed tarball in a disposable consumer. Jest and Vitest have separate inventories. The public GitHub API currently reports no workflows, no status contexts for `main`, and no applicable branch rules; the classic protection endpoint requires authentication.

## Goals / Non-Goals

**Goals:**

- Produce one stable aggregate status that can be selected later as a required check without changing repository settings in this change.
- Run all independent checks and preserve each test inventory's output even if an earlier validation step fails.
- Keep workflow permissions and action references narrow and immutable.

**Non-Goals:**

- Publishing packages, changing `prepublishOnly`, synchronizing Beads, or changing branch protection.
- Running provider-backed tests or adding provider credentials.
- Testing end-of-life Node.js releases; use the maintained LTS lines current at implementation time.

## Decisions

1. **Trigger on pushes and pull requests.** This covers branch updates and proposed changes, including fork pull requests, without the privileged `pull_request_target` event. No path filter can accidentally skip a release-relevant check.
2. **Use one matrix job and one stable aggregate job.** The matrix covers Ubuntu and Windows with Node.js 22, 24, and 26. `fail-fast: false` keeps every result visible. The final `Release validation required` job fails when any matrix entry fails, giving maintainers one stable status context to require later.
3. **Reuse existing verification contracts.** Run `npm ci`, `npm run verify:dist`, `npm exec -- tsc --noEmit --project cli/tsconfig.json`, `npm test -- --runInBand`, and `npm run test:vitest -- --maxWorkers=1 --no-file-parallelism`. Validation steps run independently after a successful install, so one failed suite does not hide the other suite's result.
4. **Keep the workflow read-only and publication-free.** Set `permissions: contents: read`; do not reference secrets or call Beads, `npm publish`, or release APIs. Pin `actions/checkout` and `actions/setup-node` to full commit SHAs verified from their upstream repositories.
5. **Report setup failures explicitly.** If checkout, runtime setup, or `npm ci` prevents the validation commands from running, emit the required incomplete-validation sentence and fail. Ordinary test and verification failures remain failed steps.
6. **Document the unavoidable package-registry access.** `npm ci` and the existing packed-consumer verifier need npm package downloads; the consumer verifier installs the local tarball and its dependencies from `registry.npmjs.org`. No provider endpoint or provider credential is required.
7. **Keep the test inventories separate.** The Beads-sync suite imports Vitest and is included by `vitest.config.ts`; Jest was also discovering it because of its broad `__tests__` glob. Add the file to Jest's ignore list, matching the existing Vitest-only MCP suite, so each test runner executes only its own tests.
8. **Repair stale baseline assertions that prevent the inventories from validating current contracts.** The comprehensive sync fixture omitted required Beads `created_at` and `updated_at` fields; the GUI fixture treated a supported module type and its collection as out of scope even though discovery intentionally retains every repository module; four export goldens still declared package version 3.6.2 while the package is 3.7.0; and the agent-engineering test expected a nested npm files entry despite the package allowlisting the complete `augment-extensions/` tree. Update these fixtures and assertions without changing product behavior or the package version. Give two existing bounded local diagnostics tests explicit 30-second test deadlines to accommodate their child-process work under the full suite.
9. **Make cross-platform tests describe portable Node.js behavior.** `path.normalize` follows the runner's native separators and preserves a non-root trailing separator, so tests convert foreign separators before normalization and check the actual trailing-separator behavior. Skill discovery returns absolute `filePath` values while diagnostics are relative and sanitized, so the privacy assertion applies to diagnostics. The agent-engineering test snapshots `.augment/extensions.json` only when that optional workspace file exists, while still asserting that the test does not create it in a clean checkout. The Swift package smoke resolves npm from `npm_execpath` or either supported Node/npm directory layout rather than assuming Windows installs npm beside the Node executable.
10. **Keep visual-design character counts stable across checkout platforms.** The Ubuntu workflow log showed that the module declares 304,728 characters while its LF checkout contains 296,675; Windows `core.autocrlf` had converted its files to CRLF, matching the stale count. Pin the complete module tree to LF in `.gitattributes` and synchronize both manifests to 296,675.

## Validation Evidence

- The first pushed matrix run, [47045554125](https://github.com/mytech-today-now/augment-extensions/actions/runs/47045554125), passed `verify:dist` and CLI typechecking in all six jobs. Its Jest and Vitest failures exposed the stale fixtures and platform assumptions corrected above.
- The follow-up run, [47047589598](https://github.com/mytech-today-now/augment-extensions/actions/runs/47047589598), passed all checks on Windows Node.js 24 and 26 but failed Jest on all Ubuntu jobs and Vitest on Windows Node.js 22. Full Node.js 24 Linux Jest passed locally with `CI=true`, `GITHUB_ACTIONS=true`, and `RUNNER_OS=Linux`; full Windows Node.js 22.23.4 Vitest passed locally with and without the equivalent Windows CI variables.
- The next run, [47050669265](https://github.com/mytech-today-now/augment-extensions/actions/runs/47050669265), passed all Windows jobs and Ubuntu Vitest but failed Jest on Ubuntu Node.js 22, 24, and 26. The authenticated job log identified the visual-design line-ending count mismatch; the initial unauthenticated log request had returned HTTP 403.
- The corrected baseline, [47054793380](https://github.com/mytech-today-now/augment-extensions/actions/runs/47054793380), passed all six Windows/Linux and Node.js 22/24/26 jobs, including distribution verification, CLI typechecking, Jest, and Vitest.
- The deliberate failure rehearsal, [47056183058](https://github.com/mytech-today-now/augment-extensions/actions/runs/47056183058), failed the stable aggregate as expected. All six Jest steps and all pre-test checks passed; all six Vitest steps reported the isolated assertion in `tests/ci-release-validation-rehearsal.test.ts`. The authenticated Ubuntu Node.js 24 log showed `expected true to be false` at the rehearsal test.
- The recovery run, [47057574590](https://github.com/mytech-today-now/augment-extensions/actions/runs/47057574590), passed all six matrix jobs and the `Release validation required` aggregate after the rehearsal commit was reverted.
- The later closeout run, [47059649467](https://github.com/mytech-today-now/augment-extensions/actions/runs/47059649467), passed all three Ubuntu jobs and Windows Node.js 26, but failed the Vitest inventory on Windows Node.js 22 and 24. The authenticated Node.js 24 log identified `EPERM` from two simultaneous `fs.rm` calls against the same temporary collection directory. Commit `8223a59` changes the test to sequential forced repeat deletion; the focused Vitest case passed locally (1 passed, 17 skipped). The corrected full matrix run, [47061141362](https://github.com/mytech-today-now/augment-extensions/actions/runs/47061141362), completed successfully across all six matrix jobs and the `Release validation required` aggregate.
- Public GitHub API inspection reported no rulesets and no main-branch status contexts. The classic branch-protection endpoint returned HTTP 401, so required-check enforcement remains NOT VERIFIED. No repository settings were changed and no package was published.

## Risks / Trade-offs

- **A dependency registry outage can fail validation.** The job remains red and reports the install or packed-consumer error; it never turns an unavailable check into a pass.
- **A green workflow is not automatically a merge gate.** The stable aggregate status must be required in repository settings separately. Those settings are not changed here, and classic protection details were not readable through the unauthenticated API.
- **The Node.js LTS matrix will need periodic updates.** Keep its versions aligned with Node.js maintained LTS releases and the package's supported runtime contract.
- **Local checkout state can affect integration assertions.** Confirm full-suite results in GitHub's clean checkout as well as the user workspace; preserve existing links, Beads exports, and working changes.
- The workflow may reveal pre-existing test-fixture drift or host assumptions. Correct only assertions and fixtures that are demonstrably inconsistent with current source contracts; do not change user-local module links to make a local inventory green.

## Migration Plan

Add the workflow and documentation, validate the change, and run a temporary failing-test rehearsal on an isolated branch before restoring the test and observing the same aggregate check pass. Rollback removes or reverts the workflow; it does not affect package contents or publication state.
