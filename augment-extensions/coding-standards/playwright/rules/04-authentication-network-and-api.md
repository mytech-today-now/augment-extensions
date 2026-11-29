# Authentication, network, and API testing

Use this rule for signed-in tests, controlled service responses, and API checks. Establish the approved test environment and data boundary first.

## Protect authentication state

1. Use dedicated test accounts and the project's approved secret injection. Never put credentials, tokens, or real state snapshots in examples, source control, URLs, or diagnostic logs.
2. Ignore `playwright/.auth/` before generating state. Treat cookies and storage snapshots as credentials. Exclude them from broadly shared reports, caches, and artifacts.
3. Authenticate in a setup project, wait for a verified signed-in result, then save `storageState`. Configure dependent projects to load that file. Use the existing installed version's authentication recipe.
4. Share an account only when tests do not interfere through server state. Use separate accounts/state per worker or role for mutating flows. Expire or recreate stale state, and check authorization failures explicitly.

Illustrative setup fragment only, for an application that implements `/login`, a named login form, and `/account`. It requires a configured test `baseURL` and a setup-project file pattern:

```ts
import { test as setup, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

setup('authenticate test account', async ({ page }) => {
  const email = process.env.E2E_EMAIL;
  const password = process.env.E2E_PASSWORD;
  if (!email || !password) throw new Error('Missing test credentials');
  await mkdir('playwright/.auth', { recursive: true });
  await page.goto('/login');
  await page.getByLabel('Email', { exact: true }).fill(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page).toHaveURL(/\/account$/);
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});
```

The default snapshot includes cookies and local storage. IndexedDB requires an explicit supported `indexedDB` option when needed; session storage requires a separate application-specific approach. Do not assume either is restored automatically. The runnable local example has no login, and this fragment is not an executable authentication implementation for an arbitrary product.

## Control network boundaries

- Register routes before navigation or the action that issues a request. Match the relevant endpoint and method without intercepting unrelated resources.
- Use `route.fulfill` for deterministic UI scenarios. A mock's schema should reflect a real service contract, including error status and response shape.
- Use `route.continue` for real network access, `route.abort` for a deliberate transport failure, or `route.fetch` followed by `fulfill` when modifying a real response is required.
- If service workers hide requests from routing, consider `serviceWorkers: 'block'` in the scoped mock test project. Keep separate service-worker tests when offline behavior is a requirement.
- Sanitize HAR recordings before storing or sharing them. Mock third-party boundaries rather than depending on remote availability.

The bundled fixture routes `/api/items` to known local data before opening the catalog. This checks the UI under a supplied response. Its separate API test checks the real local endpoint, without the page's route interception.

## Test APIs deliberately

Use the built-in `request` fixture for isolated API calls with configured options. `page.request` and `context.request` share their browser context's cookie storage; the standalone request fixture does not automatically acquire a page login. Set up authentication explicitly at the appropriate boundary.

Assert the response status, relevant headers, and parsed body contract. Include unauthorized, invalid-input, or not-found cases when they are part of the behavior. Do not retry a state-changing request without considering duplicate effects. For a manually created `APIRequestContext`, call `dispose` in teardown. The built-in fixture manages its own lifetime. Keep API-created data owned, uniquely named, and safely cleaned up.

References: [authentication](https://playwright.dev/docs/auth), [project dependencies](https://playwright.dev/docs/test-projects#dependencies), [network](https://playwright.dev/docs/network), [API testing](https://playwright.dev/docs/api-testing), [request context API](https://playwright.dev/docs/api/class-apirequestcontext).
