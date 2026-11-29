# Playwright module implementation and verification

Date: 2026-11-29. Task: `bd-jc7t`. Environment: Windows, Node.js 24.14.1, npm 11.11.0.

## Result

Added `coding-standards/playwright` at `augment-extensions/coding-standards/playwright/`, version 1.0.0. Its 19 files contain five substantive rules, synchronized manifests, README, changelog, VERSION, and a complete local TypeScript/JavaScript example package. The recursive self-inclusive count is 38,966 characters. Module-specific LF attributes keep the count stable across checkouts.

The module covers configuration and browser/device projects, accessible locators, auto-waiting and assertions, test boundaries, fixtures, isolation, parallel data ownership, optional page objects, authentication state, credentials, route interception, API checks, retries, CI, traces, and diagnosis.

Inspection confirmed recursive manifest discovery, metadata-based search, generic static GUI asset enumeration, and existing scoped link services. No GUI production code, second registry, new Augx dependency, or architectural OpenSpec change was needed. The existing terminal-manager specification governs the integration tests. Root VERSION and package version remain 3.6.1.

Updated the curated `modules.md`, generated `cli/MODULES.md`, README module listing, Unreleased changelog, coordination task/file records, and existing installed-package verifier. Beads updates use the native CLI; its JSONL export was not hand-edited.

## Verification

| Check | Result |
| --- | --- |
| `node cli/dist/cli.js validate coding-standards/playwright` | Passed structure, metadata/category, documentation, and exact count. Six advisory URL warnings identify official `playwright.dev` references, with no errors. |
| `node cli/dist/cli.js catalog --output cli/MODULES.md --check` | Passed. Generated catalog has 54 modules, including the new module. |
| `npm run lint` | Passed after fixing a control-character-regex lint error in the new test. |
| `npm run build` | Passed. |
| `npm test -- --runInBand --json --outputFile=test-artifacts/playwright-2026-11-29/jest-results.json` | 32 suites passed; 409 tests passed, 1 existing test skipped. Includes all 13 new Playwright integration tests. |
| Focused Vitest command below | 8 files and 155 tests passed. |
| Copied examples: `npm run typecheck` | Passed with the example's pinned dependencies in an isolated copy. |
| Copied examples: `npx playwright test --list` | Listed 24 tests, six per configured project. |
| Copied examples: `npm test -- --project=chromium` | 6 passed with no retry. |
| Copied examples: `npm test` | 24 passed with no retry across Chromium, Firefox, WebKit, and Pixel 7 Chromium emulation. |
| `npm pack --ignore-scripts --pack-destination test-artifacts/playwright-2026-11-29 --json` | Passed. Every one of the 54 discovered manifests and all 19 declared Playwright assets were present. |
| `node scripts/verify-gui-package.cjs test-artifacts/playwright-2026-11-29/mytechtoday-augment-extensions-3.6.1.tgz` | Passed 75 installed-consumer checks on Node 24.14.1 in a separate temporary directory. |
| `node --check scripts/verify-gui-package.cjs` | Passed. |
| Whitespace, inventories, relative documentation links, empty-file and forbidden-punctuation checks | Passed. |

Focused Vitest command:

```sh
npm run test:vitest -- tests/gui-integration.test.ts tests/unit/utils/module-discovery.test.ts tests/unit/modules/list.test.ts tests/unit/modules/search.test.ts tests/unit/modules/show.test.ts tests/unit/modules/link-command.test.ts tests/unit/modules/unlink.test.ts tests/integration/workflows/module-lifecycle.test.ts --maxWorkers=1
```

The new integration suite checks synchronized metadata, VERSION, every declared file, exact counts, documentation links, project-agnostic validation, useful search terms, and real compiled CLI list/search/show/validate/link/unlink commands. GUI sessions exercise the actual command through its injectable prompt interface, including source browsing, cancellation, unavailable assets, malformed configuration, repeated management, persisted link state, and preservation of pinned siblings, unavailable records, and custom fields. Static browsing is guarded against subprocess execution.

The installed-package verifier checks Playwright search aliases, shipped source assets and counts, the validator, CLI repeated linking/unlinking, GUI search, cancellation, linking, reopening, README/rule/TS/JS browsing, and unlinking. Existing module checks remain active. The package SHA-256 is `5125a8267aaab1c89e69699152dba1e827cc13d087cc8ea54c6d4cb1898424e9`.

## Real terminal check

Ran the compiled `augx gui` command in a Windows PTY against `test-artifacts/playwright-2026-11-29/tty-project`. Keyboard navigation found `coding-standards/playwright` with mixed-case `pLaYwRiGhT`, displayed its canonical metadata, read README, locator rules, and both JavaScript and TypeScript test source, linked the module, and displayed the refreshed linked version. Unlinking returned to the unlinked detail state, and a direct configuration assertion verified the original pinned Python record and custom settings were preserved. The terminal manager then exited normally. Automated integration and installed-consumer tests additionally verify cancellation and repeated management.

## Example execution and boundaries

Copied the entire examples directory to `test-artifacts/playwright-2026-11-29/examples`, installed its pinned dependencies with `npm install --ignore-scripts --no-audit --no-fund`, and installed matching browsers with `npx playwright install chromium firefox webkit`. Nothing was installed into the canonical module directory or added to Augx's dependency manifest.

The TypeScript UI cases use deterministic intercepted responses. The JavaScript cases exercise the real local JSON endpoint and a browser path against that endpoint. All application traffic stays on loopback. These checks establish runnable example behavior, not another product's login or production backend behavior. The authentication setup in the rules is an explicitly illustrative recipe and was not executed.

The existing skipped Jest test is Swift example compilation, requiring an available Swift 6 toolchain. Full Vitest, other Node runtimes, POSIX platforms, physical devices, manual screen-reader testing, and consuming-application/provider/deployment checks were not run in this change. No npm publication or workspace version bump was performed.

## Corrected validation attempts

The first new integration run passed 12 of 13 tests. Its badge assertion incorrectly expected a prompt-choice label in console output. The corrected assertion inspects the actual rendered prompt choice, retaining the linked-badge requirement; the suite then passed all 13 cases.

An intermediate multi-suite Jest invocation included the nonexistent path `cli/src/utils/__tests__/modules-catalog.test.ts`. Its other four suites passed 34 tests, but that invocation failed on the missing path. The subsequent full Jest run passed all 32 actual suites, including catalog coverage. No production code or test expectations were weakened to address either invocation.

## Sources and handoff

Guidance was checked against current official Playwright documentation on 2026-11-29, including [best practices](https://playwright.dev/docs/best-practices), [locators](https://playwright.dev/docs/locators), [assertions](https://playwright.dev/docs/test-assertions), [fixtures](https://playwright.dev/docs/test-fixtures), [authentication](https://playwright.dev/docs/auth), [network](https://playwright.dev/docs/network), and [CI](https://playwright.dev/docs/ci-intro). Additional official topic and API references are linked directly from the relevant rules. The example's Playwright 1.65.1 package version and Node requirement were checked through official npm package metadata.

Evidence is retained locally under `test-artifacts/playwright-2026-11-29/`: Jest JSON/log output, focused Vitest output, browser-run logs and HTML report, validator output, pack inventory/tarball, and installed-consumer verification JSON. These generated artifacts are ignored. The module's own version, count, inventory, and references are reviewable in committed source.

To use the guidance, run `augx link coding-standards/playwright` or search `playwright` in `augx gui`. Reversing the link uses the ordinary unlink operation. To remove the module implementation, revert the implementation commit and regenerate the catalog through the checkout CLI. No new task follow-up is required for the requested module scope.
