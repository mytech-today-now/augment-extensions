# Isolation, fixtures, and design

Use this rule for shared setup, parallel execution, test data, and abstractions.

## Make tests independent

- Use the built-in test-scoped `page` and `context` fixtures. Each test gets an isolated browser context by default, while the browser can be reused for efficiency.
- Do not share a mutable page across tests in `beforeAll`, depend on a preceding test's login, or assume execution order.
- Give server-side data unique test/worker identifiers. Context isolation separates browser state, not accounts, databases, files, or external effects.
- Create required data through a supported test API or fixture and remove only data owned by the test. Register cleanup early enough to run after setup or assertion failures.
- Verify an order-dependent failure by running the affected test alone and with neighboring tests. Do not solve data collisions by making the whole suite serial.

Use `beforeEach` for a small common action. Use a fixture when setup has a named resource, dependencies, configuration, or paired teardown. Keep fixtures near the tests that need them, and import their extended `test` consistently.

## Put lifecycle in fixtures

For a temporary local file, a test fixture can own both creation and cleanup. This fragment assumes an existing TypeScript Playwright project:

```ts
import { test as base, expect } from '@playwright/test';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';

export const test = base.extend<{ uploadFile: string }>({
  uploadFile: async ({}, use, testInfo) => {
    const directory = testInfo.outputPath('owned-upload');
    const file = path.join(directory, 'notes.txt');
    try {
      await mkdir(directory, { recursive: true });
      await writeFile(file, 'Example notes', 'utf8');
      await use(file);
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  },
});
export { expect };
```

Use worker-scoped fixtures only for resources safe to share for that worker. Tests mutating the same account still need isolation within that boundary. Do not make a worker fixture depend on a test-scoped page. Retry attempts can run in replacement workers, so use durable ownership IDs and cleanup policies for remote resources rather than relying exclusively on process memory.

## Keep abstractions useful

Extract a helper when several tests repeat the same domain action. A page object can group stable locators and meaningful operations; keep the expected business result visible in the test. Avoid a universal base page, wrappers for every Playwright method, and helpers that secretly navigate, sleep, retry, and assert unrelated behavior.

```ts
import type { Page } from '@playwright/test';

export class SearchPanel {
  constructor(private readonly page: Page) {}

  async find(term: string) {
    await this.page.getByRole('textbox', { name: 'Search' }).fill(term);
    await this.page.getByRole('button', { name: 'Find', exact: true }).click();
  }
}
```

This optional abstraction assumes that named search UI exists. For a single short test, direct locators are often clearer. Choose a helper's name and return value around a current reuse need. Keep async methods awaited, retain Playwright error context, and avoid catching assertion failures merely to return `false`.

References: [isolation](https://playwright.dev/docs/browser-contexts), [fixtures](https://playwright.dev/docs/test-fixtures), [parallelism](https://playwright.dev/docs/test-parallel), [page objects](https://playwright.dev/docs/pom).
