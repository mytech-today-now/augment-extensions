# Test design and asynchronous behavior

Test an externally observable contract. Choose the smallest boundary that exercises the defect: a pure function for a calculation, a real temporary configuration file for persistence, or an integration test for routing between components.

- Name the trigger and expected outcome. Arrange only data needed by that case, invoke the public operation and assert its meaningful result or state transition.
- Cover success, invalid input, dependency rejection and relevant boundaries. Prefer a regression case that fails with the previous defect to a test that repeats implementation expressions.
- Use `toBe` for primitive identity, `toEqual` for structural values, `toStrictEqual` when undefined properties, prototypes or sparse arrays matter, and `toThrow` around a function invocation. Assert error type/message where it is contractual.
- Use `test.each` for genuinely parallel cases, with labels that identify failures. Avoid a single loop that hides which case failed.
- Create fresh mutable fixtures and mocks per test. Avoid reliance on ordering, shared process state or a test that must run first. Use bounded temporary directories and close/remove only resources the test created.

```js
const { expect, test } = require('@jest/globals');
const { total } = require('./cart.cjs');

test.each([[100, 2, 200], [0, 3, 0]])(
  'prices %i cents times %i units as %i cents', (price, units, expected) => {
    expect(total(price, units)).toBe(expected);
  },
);
test('rejects a negative unit count', () => {
  expect(() => total(100, -1)).toThrow(RangeError);
});
```

The executable version lives in `examples/javascript/`. No network or production credentials are needed.

## Promises and callbacks

1. Return or await every promise that determines test completion, including `expect(...).resolves` and `.rejects`. An unawaited rejection assertion can pass before the work fails.
2. Prefer `await expect(operation()).rejects.toThrow(...)` for rejection contracts. A bare `try/catch` can pass if the operation resolves. If branching assertions are unavoidable, use `expect.assertions(n)` or `expect.hasAssertions()` and explicitly fail the unexpected branch.
3. Assert state after awaited work, including absence of writes on rejection when that is the contract. Test the same rejection through the boundary that was previously broken.
4. Use callbacks only for callback APIs. Call `done(error)` on failure, or wrap the callback in a promise. Never combine a returned promise with a `done` callback in one Jest test.
5. Keep timeouts bounded and justified by expected work. Increasing a suite timeout does not fix a forgotten await, blocked resource or leaked timer.

```js
test('propagates a local repository failure', async () => {
  const repository = { read: jest.fn().mockRejectedValue(new Error('offline')) };
  await expect(loadCart(repository, 'cart-1')).rejects.toThrow('offline');
  expect(repository.read).toHaveBeenCalledWith('cart-1');
});
```

Import `test`, `expect` and `jest` from `@jest/globals` in files that use explicit globals. The full `loadCart` implementation and test are supplied in the examples.

## Resource ownership

- Await setup/teardown hooks. Use `afterEach` or `finally` to release file handles, subscriptions, servers and mocks even when an assertion fails.
- For server integration, bind a loopback ephemeral port, await readiness, and await server closure. A passing request assertion does not establish clean shutdown.
- Substitute local repositories or temporary files for ordinary unit tests. Keep real network/provider tests opt-in, isolated and separately reported.
- Test cancellation and late completion when the application owns them. Preventing the test process from exiting is a signal to diagnose, not a reason to add `--forceExit`.

See [Jest 29.7 getting started](https://jestjs.io/docs/29.7/getting-started) and [the Jest API](https://jestjs.io/docs/29.7/jest-object). Prefer explicit assertions about behavior over snapshots of incidental call sequences.
