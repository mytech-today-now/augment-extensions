# Coverage and Assertions

Compare tests with intended behavior, then check whether each relevant assertion would detect a meaningful regression. Describe gaps in terms of the behavior at risk, not a target percentage.

## Assess relevant completeness

Where applicable, compare the tests with:

- Requirements, acceptance criteria, and changed behavior.
- Important branches, state transitions, and input boundaries.
- Expected failures, validation errors, recovery paths, and permission or dependency failures.
- Relevant integration boundaries and interactions between components.
- Regression behavior that previously failed or is central to the feature.

Do not require a test for every listed area. Select the cases that matter for the behavior and its impact, and explain why a meaningful omission could reduce confidence. A line or branch coverage percentage can help locate unvisited code, but it does not establish that assertions are useful or that the behavior is covered.

## Check assertion strength

Ask what observable outcome the test verifies and whether the assertion would fail if that outcome regressed. Look for assertions that are tautological, vacuous, overly broad, missing, or satisfied by incorrect results. For example, `expect(total).toBeDefined()` may pass even when a calculation returns the wrong amount.

```js
// A weak assertion accepts an incorrect total such as 1,000.
expect(total).toBeDefined();

// A behavior-level assertion checks the required result.
expect(total).toBe(900);
```

Prefer assertions on externally meaningful results, state changes, messages, or contracts. Avoid adding checks for internal calls or structure unless the requirement depends on that contract. Recommend a stronger assertion only when there is evidence of a meaningful gap; do not add brittle detail merely to increase assertion count.

## Describe the gap

Point to the test and the requirement or behavior it covers incompletely. State a concrete failure that could pass unnoticed and its impact. If the reviewer cannot establish that the behavior is required, ask for the source or label the uncertainty rather than inventing an acceptance criterion.
