# Runnable local examples

Copy this entire directory to an empty scratch project outside the Augx checkout before installing or running it. The example uses Node.js 22 or newer, npm, and pinned `@playwright/test` 1.65.1. Its package and Node baseline are independent of Augx's runtime requirements. A fresh install needs registry access; browser installation needs download access and suitable OS support.

## Run

From the copied directory:

```sh
npm install
npx playwright install chromium firefox webkit
npm run typecheck
npm test -- --project=chromium
npm test
```

The first install generates a lockfile. Review and retain it in your consuming project, then use `npm ci` for reproducible subsequent installs. The shipped guidance intentionally contains no generated lockfile, browser binaries, dependency directories, state snapshots, reports, or test output.

On a supported Linux CI image that needs browser OS libraries, use `npx playwright install --with-deps chromium firefox webkit` with appropriate runner permissions. See [CI guidance](../rules/05-ci-debugging-and-reliability.md).

The configuration starts `server.cjs` on loopback port 4179 and waits for `/health`. It refuses to reuse an existing process. If the port is busy, set `PLAYWRIGHT_EXAMPLE_PORT` to an unused integer from 1024 to 65535 in your shell, then rerun. Both configuration and server read that variable. No account or secret is needed, and all application requests remain local.

## Files and expected behavior

- `catalog.html` and `server.cjs`: a small local catalog with search, a JSON API, and a not-found response. No persistent server data or external assets.
- `playwright.config.ts`: Chromium, Firefox, WebKit, and Pixel 7 Chromium emulation, with bounded CI retries, failure traces/screenshots, and an HTML report.
- `fixtures.ts`: a test-scoped TypeScript fixture intercepts the catalog response before navigation. The built-in page fixture closes its context and routes after each test.
- `tests/catalog.spec.ts`: three UI cases for filtering, empty results, and service failure. These test supplied responses rather than a real backend.
- `tests/api.spec.cjs`: two real local API checks and one JavaScript UI test against the local server without interception. This is CommonJS JavaScript, with no TypeScript annotations. The fixture package uses a TypeScript config for both languages.
- `tsconfig.json`: a strict, separate compiler check for the TypeScript config, fixture, and tests. Playwright's transform alone is not a type check.

Expect six tests per project, 24 for the full configuration, with zero retries on an ordinary local run. A browser project can execute API tests too; split API checks into their own project in a larger suite if repeating them adds no value. `mobile-chromium` exercises emulation, not a physical device. The sample's context-isolation assertion should remain true under `--repeat-each=3`.

## Diagnose and adapt

```sh
npm test -- --project=chromium --repeat-each=3
npm test -- --project=chromium --debug
npx playwright show-report
```

Keep direct locators until shared domain actions justify a helper or page object. Adapt endpoint contracts and server startup to the consuming application. The authentication recipe in the rules is illustrative and is not run here. Passing these examples does not verify another application's login, backend, accessibility, deployment, or real-device behavior.

## Generated files

Before adoption, merge these patterns into the consuming project's ignore file using its existing conventions:

```gitignore
node_modules/
playwright/.auth/
playwright-report/
test-results/
blob-report/
```

Do not share authenticated state or secret-bearing traces. Retain failure artifacts only under the project's access and retention policy. Never install dependencies inside the canonical module directory, since generated files change its inventory and recursive character count.
