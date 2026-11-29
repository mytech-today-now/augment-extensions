'use strict';
const { test, expect } = require('@playwright/test');

test('reads the real local catalog API contract', async ({ request }) => {
  const response = await request.get('/api/items');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
  expect(await response.json()).toEqual([{ id: 'notebook', name: 'Notebook' }]);
});

test('returns a structured error for an unknown endpoint', async ({ request }) => {
  const response = await request.get('/api/missing');
  expect(response.status()).toBe(404);
  expect(await response.json()).toEqual({ error: 'Not found' });
});

test('renders the real local service response in a fresh browser context', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('list', { name: 'Catalog items' }).getByRole('listitem')).toHaveText(['Notebook']);
  await expect(page.getByRole('status')).toHaveText('1 item');
  expect(await page.evaluate(() => localStorage.getItem('owned-example'))).toBeNull();
  await page.evaluate(() => localStorage.setItem('owned-example', 'this test only'));
});
