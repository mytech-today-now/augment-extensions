import { test as base, expect } from '@playwright/test';
import type { Page } from '@playwright/test';

export const test = base.extend<{ catalog: Page }>({
  catalog: async ({ page }, use) => {
    await page.route('**/api/items', route => route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { id: 'notebook', name: 'Notebook' },
        { id: 'pencil', name: 'Pencil' },
      ]),
    }));
    await page.goto('/');
    await use(page);
  },
});
export { expect };
