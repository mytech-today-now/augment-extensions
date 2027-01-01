# Maintainability

Review whether a future contributor can understand what behavior a test protects and change it without unnecessary breakage. Tie each concern to clarity, isolation, confidence, or the cost of maintaining the suite.

## Intent and structure

- Check that the test name, setup, action, and assertion make the expected behavior clear.
- Look for setup or teardown that obscures the scenario, leaks state, or makes failures hard to diagnose.
- Assess whether the test boundary fits the behavior. Do not insist on one test level when project terminology or architecture differs.
- Check whether reusable fixtures reduce meaningful duplication without hiding important differences between cases.

## Substitutes and data

Review mocks, fakes, stubs, simulators, and fixtures for whether they preserve the contract relevant to the test. A substitute that simply repeats the implementation's answer can create false confidence. Record the limit of a substitute when the test cannot establish real dependency behavior.

```js
const gateway = fakeGateway({ chargeStatus: 'declined' });
const result = processCharge(gateway);
expect(result.status).toBe('declined');
```

This synthetic sketch illustrates a fake that returns a relevant contract outcome. Reviewers still check whether the fake is realistic for the behavior under review.

Check whether data is representative for the behavior without embedding secrets or customer information. Prefer small synthetic cases that make boundary conditions and expected outcomes clear. Avoid broad fixtures whose unrelated details make a change hard to understand.

## Coupling and duplication

Look for brittle snapshots, selectors, or assertions tied to internal implementation details that can change without changing intended behavior. Consider whether repeated cases are useful examples of separate behavior or merely costly duplication. Recommend simplification only when the evidence shows it would improve clarity, stability, or confidence.
