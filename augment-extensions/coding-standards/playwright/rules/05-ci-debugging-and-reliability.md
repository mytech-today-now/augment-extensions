# CI, debugging, and reliability

Use this rule when wiring automation, investigating flakes, or reporting test evidence.

## Make the run reproducible

1. Use the repository's lockfile and matching package-manager install command. In an npm project with a committed lockfile, use `npm ci`.
2. Use a Node runtime supported by the installed Playwright version. Install matching browser binaries and required OS libraries on the runner.
3. Run the separate TypeScript check when applicable, then the chosen browser projects. Start with modest worker concurrency and adjust based on runner resources and data isolation.
4. Fail CI on committed focused tests with `forbidOnly`. Apply the project's policy for skipped and flaky tests rather than hiding them in reports.

For the copied example package, first generate and review its lockfile with `npm install`; subsequent npm CI runs can use:

```sh
npm ci
npx playwright install --with-deps chromium firefox webkit
npm run typecheck
npm test
```

The install command can install system packages on supported Linux hosts. Use it in an appropriate CI image; adapt browser installation to the runner's OS and permissions. Do not assume a cached browser installation matches the lockfile. If using a Playwright container, align the image version and package version.

## Retain useful failure evidence

- Keep retries bounded. A retry pass is evidence of flakiness, not a clean first-attempt pass. Investigate its cause and record it.
- `trace: 'on-first-retry'` records a retry, so it needs retries to be enabled. Use `retain-on-failure` to keep traces from failing attempts even with zero retries, accepting recording overhead.
- Prefer failure screenshots and targeted traces over always-on video. Traces can contain DOM snapshots, source, request bodies, and secrets. Limit artifact access and retention, and use non-sensitive fixtures.
- Preserve the failing command, project, installed version, first failure, and diagnostic artifacts before changing a test.

Useful commands within a configured Playwright project:

```sh
npx playwright test tests/catalog.spec.ts --project=chromium --workers=1
npx playwright test tests/catalog.spec.ts --project=chromium --repeat-each=10
npx playwright test tests/catalog.spec.ts --project=chromium --debug
npx playwright test --ui
npx playwright show-report
npx playwright show-trace test-results/path-to-failure/trace.zip
```

Replace the illustrative trace path with an actual generated artifact. Inspector and UI mode need a desktop environment. Open the trace for the original failure to inspect action logs, locator matches, DOM state, and network activity.

## Diagnose the cause

For an intermittent failure, check in this order:

1. Missing await, ambiguous locator, premature assertion, or hidden control.
2. Shared data, reused authentication, order dependence, cleanup gaps, or retry collisions.
3. Uncontrolled network, time, locale, animation, environment mismatch, or resource pressure.
4. An application race or product regression revealed by the test.

Replace sleeps with the specific observable signal. Do not use retries, serial mode, forced clicks, or blanket timeout increases as the final fix without evidence. If quarantining a known flake, retain ownership, a follow-up issue, and a bounded removal plan.

## State what passed

Report the command, browser/project matrix, pass/fail/skipped counts, retries, and environment. Separate module/CLI tests, mocked UI examples, local browser tests, and tests against the consuming application. Emulation does not verify physical devices. Automated browser success does not establish manual keyboard/screen-reader behavior, production service behavior, or deployment success.

References: [CI introduction](https://playwright.dev/docs/ci-intro), [CI details](https://playwright.dev/docs/ci), [retries](https://playwright.dev/docs/test-retries), [debugging](https://playwright.dev/docs/debug), [trace viewer](https://playwright.dev/docs/trace-viewer-intro).
