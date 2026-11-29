# Locators and assertions

Use this rule when a test selects elements, waits for a state change, or verifies browser behavior.

## Select the user's target

1. Prefer `getByRole` with an accessible name for interactive controls and headings. Use `getByLabel` for labeled fields and `getByText` for relevant non-interactive text.
2. Scope to a semantic region, dialog, or row when the same name occurs more than once.
3. Use an agreed `getByTestId` contract when a stable semantic target is unavailable or localization makes a text locator unsuitable.
4. Avoid generated CSS classes, deep DOM paths, and XPath coupled to layout. A short CSS selector can be appropriate for a stable technical boundary; explain that choice.

Assume a product exposes a labeled search field and a results list:

```ts
const results = page.getByRole('list', { name: 'Search results' });
await page.getByRole('textbox', { name: 'Search' }).fill('Notebook');
await page.getByRole('button', { name: 'Find', exact: true }).click();
await expect(results.getByRole('listitem')).toHaveText(['Notebook']);
```

Import `expect` from the same Playwright fixture module as `test`. Await every action and asynchronous assertion. Use `filter({ hasText })` or `filter({ has: locator })` to disambiguate a meaningful container. Avoid `first()` or `nth()` simply to suppress a strict-mode error. Position is reasonable only when ordering is part of the behavior being checked.

## Wait for a meaningful signal

Actions such as `click` perform actionability checks; they do not prove that all subsequent application work has finished. Verify the resulting user-visible state with retrying assertions such as `toBeVisible`, `toHaveText`, `toHaveURL`, or `toBeEnabled`.

```ts
// A one-time snapshot can race an asynchronous render.
expect(await page.getByRole('status').textContent()).toBe('Saved');

// A web-first assertion retries the observable condition.
await expect(page.getByRole('status')).toHaveText('Saved');
```

- Do not add `waitForTimeout` sleeps to synchronize tests. Wait for the relevant UI, response, download, or application signal.
- Register an event wait before its triggering action. For example, create `const download = page.waitForEvent('download')`, click the export button, then await `download`.
- When a response itself is the contract, start `waitForResponse` before the action and match the intended URL and method. A response does not guarantee that the UI has rendered it.
- Do not use `networkidle` as a general readiness signal for applications with polling or persistent connections.
- Avoid `force: true` and DOM evaluation clicks as routine fixes for overlays, disabled controls, or incomplete hydration. Diagnose why the real interaction cannot occur.

## Choose assertions and boundaries

Assert the outcome that would reveal the reported regression. A button being clickable is weaker evidence than the expected saved item appearing after a reload. Use negative cases for errors, empty results, and authorization boundaries when relevant. Ensure a negative assertion is made after the application reached a known state, so it cannot pass before the feature loaded.

Keep business calculations in fast unit tests, service contracts in API/integration checks, and critical user journeys in browser tests. A mocked UI test verifies presentation and interaction under the supplied response. Retain a smaller real service path to verify integration when that is part of the acceptance criteria. Role locators help exercise semantics but do not constitute a complete accessibility audit.

References: [locators](https://playwright.dev/docs/locators), [assertions](https://playwright.dev/docs/test-assertions), [auto-waiting](https://playwright.dev/docs/actionability), [best practices](https://playwright.dev/docs/best-practices).
