# Synthetic Test Review

**Illustrative fictional example only.** Names, requirements, values, and test code below are synthetic. No tests described here were run, and no intermittent failure was observed.

## Scope

- **Synthetic requirement:** For a fictional quote, applying a 100-cent discount to a 1,000-cent subtotal returns 900 cents.
- **Synthetic test:** `quote-discount.test.js`, case `applies a discount`.
- **Review evidence:** Static inspection of the code shown below only.
- **Execution:** Not run. This is not a test result.

```js
it('applies a discount', () => {
  const total = totalAfterDiscount(1000, 100);
  expect(total).toBeDefined();
});
```

## Finding TR-1

- **Kind:** Observed test-design gap in this synthetic example.
- **Requirement:** The synthetic requirement above expects a result of 900 cents.
- **Evidence:** The assertion checks only that `total` is defined. A result of 1,000 cents would also satisfy this assertion.
- **Likely impact:** The test would not detect an implementation that ignores the discount, reducing confidence in this behavior.
- **Recommendation:** Assert the expected observable total, `900`, and add boundary cases only where the consuming project's requirements call for them.
- **Uncertainty:** The synthetic requirement is the complete source for this example. No external project requirements are implied.
- **Disposition:** Not reviewed by a human. Illustrative only.

## Plausible timing risk

A different synthetic test waits for a fixed 250 milliseconds before checking a status message. That fixed delay may be too short or unnecessarily long on some environments. This is a plausible timing risk based on the shown test structure, not evidence that the test failed intermittently. No flakiness claim is made. A reviewer could check whether the framework supports waiting for the expected condition and whether the test cleans up any asynchronous work.

## Evidence limits

This example demonstrates how a reviewer can connect a requirement to an assertion and state a possible timing concern. It does not establish that either fictional test passed, failed, or was run. Use the consuming project's severity labels, finding format, privacy rules, and disposition process in real reviews.
