import { test, expect } from '../fixtures';

test('filters the catalog by its accessible search control', async ({ catalog }) => {
  const items = catalog.getByRole('list', { name: 'Catalog items' }).getByRole('listitem');
  await expect(items).toHaveText(['Notebook', 'Pencil']);
  await catalog.getByRole('searchbox', { name: 'Search catalog' }).fill('pencil');
  await catalog.getByRole('button', { name: 'Find', exact: true }).click();
  await expect(items).toHaveText(['Pencil']);
  await expect(catalog.getByRole('status')).toHaveText('1 item');
});

test('shows an empty result after a completed search', async ({ catalog }) => {
  await expect(catalog.getByRole('status')).toHaveText('2 items');
  await catalog.getByRole('searchbox', { name: 'Search catalog' }).fill('missing');
  await catalog.getByRole('button', { name: 'Find', exact: true }).click();
  await expect(catalog.getByRole('status')).toHaveText('0 items');
  await expect(catalog.getByRole('listitem')).toHaveCount(0);
});

test('shows a service failure instead of a successful empty catalog', async ({ page }) => {
  await page.route('**/api/items', route => route.fulfill({
    status: 503, contentType: 'application/json', body: JSON.stringify({ error: 'Unavailable' }),
  }));
  await page.goto('/');
  await expect(page.getByRole('alert')).toHaveText('Catalog unavailable');
  await expect(page.getByRole('status')).toHaveText('Unavailable');
});
