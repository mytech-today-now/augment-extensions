# Baseline and configuration

Use this rule when adding Playwright or changing its configuration. Start with the existing project's test commands and lockfile, rather than generating a parallel test system.

## Establish the contract

1. Identify the installed `@playwright/test` version, Node runtime, package manager, module format, and TypeScript settings.
2. Inspect existing test directories, authentication setup, CI jobs, environment variables, and browser support policy.
3. Keep Playwright package and browser binaries aligned. After a package upgrade, install its corresponding browser builds and run the relevant matrix.
4. Add dependencies only in the consuming application if needed. A guidance module is not an instruction to install software in an unrelated repository.

Keep tests organized by behavior or feature. Use descriptive `*.spec.ts` or `*.spec.js` names and the configured `testDir`/`testMatch`. Setup files should have a distinct pattern so ordinary projects do not accidentally execute authentication setup as a normal test. For TypeScript, run `tsc --noEmit` separately with the project's test configuration.

## Keep settings explicit

The following is a configuration fragment, to merge into an existing config. The runnable example supplies its own complete server configuration.

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  globalTimeout: 300_000,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  use: { trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
```

- Put shared browser options under `use`; runner options such as retries and workers belong at the configuration or project level.
- Set `baseURL` to an explicitly chosen test environment. Do not silently default environment-changing tests to production.
- Manage a local application's startup with `webServer`, a readiness URL, bounded timeout, and an owned command. Keep `reuseExistingServer` false in CI. When enabling reuse locally, ensure the existing process is the intended application.
- Give parallel jobs separate ports and data namespaces. A browser context does not isolate a shared server or database.
- Use bounded, purposeful timeouts. Increasing every timeout usually conceals the failure's cause.

## Select browser and device projects

Use Chromium, Firefox, and WebKit projects when the supported product needs coverage across those engines. A quick Chromium subset can provide development feedback, followed by the supported release matrix. Keep browser-specific tests conditional only for a documented platform difference, not to mask a regression.

A device descriptor configures emulation such as viewport, user agent, and touch support. Spread the descriptor before intentional overrides. Add a mobile project for relevant layout and input behavior; desktop browser success does not prove those paths. Emulated mobile Chrome or Safari does not establish physical Android/iOS device behavior or installed Safari compatibility.

Avoid multiplying every locale, device, browser, and user role without a risk-based need. Keep a small critical-flow matrix and focused cases for relevant differences. Record any excluded supported combination explicitly.

References: [installation and requirements](https://playwright.dev/docs/intro), [configuration](https://playwright.dev/docs/test-configuration), [use options](https://playwright.dev/docs/test-use-options), [projects](https://playwright.dev/docs/test-projects), [emulation](https://playwright.dev/docs/emulation), [web server](https://playwright.dev/docs/test-webserver).
