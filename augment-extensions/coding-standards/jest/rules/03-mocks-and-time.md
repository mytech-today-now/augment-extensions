# Mocks and time

Replace dependencies at an intentional boundary, such as persistence, time or a remote client. Preserve the behavior under test. A mocked resolver plus a mocked service cannot verify their integration.

- Use `jest.fn()` for injected functions; use `mockResolvedValue` and `mockRejectedValue` for asynchronous dependencies.
- Use `jest.spyOn(object, 'method')` when observing an existing method. A spy calls the original implementation unless you replace it with `mockImplementation` or another mock result.
- Assert relevant arguments and effects. Exact call count is useful when duplicates are a defect; avoid coupling a test to every private method call.
- Prefer fresh injected dependencies over repeated global module-cache resets. Use `jest.isolateModules` or `jest.resetModules` only when module initialization itself is the boundary being tested.

## Clear, reset and restore

| Operation | Effect | Appropriate use |
|---|---|---|
| `mockClear` / `clearAllMocks` | Clears recorded calls, results, contexts and instances; preserves implementations | Reuse a deliberately configured mock with fresh history |
| `mockReset` / `resetAllMocks` | Also replaces implementations with empty functions | Rebuild all behavior explicitly before the next case |
| `mockRestore` / `restoreAllMocks` | Restores spies and supported replaced properties | Return real object methods/properties after interception |

`restoreAllMocks` does not undo arbitrary assignments or restore an unrelated `jest.fn()`. Save and restore any manually assigned global or environment property. The config options `clearMocks`, `resetMocks` and `restoreMocks` apply before tests; understand their effects before enabling them together. Resetting every mock can erase a setup implementation unexpectedly.

## Module mocks

- Under the usual CommonJS transform, `jest.mock` hoisting depends on the transformer. Keep factories self-contained and inspect the installed transform's behavior. Do not presume arbitrary variables are initialized when the factory runs.
- For a partial CommonJS mock, spread `jest.requireActual` only when its module initialization is safe, then override the narrow dependency. Import the consumer after setting up non-hoisted mocks.
- Native ESM evaluates static imports first. It does not share CommonJS hoisting semantics. Jest 29.7's `jest.unstable_mockModule` requires a factory and a subsequent dynamic import. This API is experimental; use version-specific guidance rather than replacing all imports mechanically.

## Fake clocks and microtasks

1. Enable modern fake timers in the test or a narrow suite. Set system time explicitly if the contract reads dates.
2. Start the operation, advance only the required duration, await the resulting promise and assert outcomes. Timer advancement and promise callbacks are distinct queues. Jest 29.7's `advanceTimersByTimeAsync` permits promise callbacks to run while advancing modern timers.
3. Cancel scheduled work when testing disposal. Assert no remaining timers before teardown for code that promises complete cleanup.
4. Clear only test-owned pending work and return to real timers in `afterEach`/`finally`. Restore spies and other global changes even if the test fails. Do not let one fake-clock suite change the next suite's clock.
5. Avoid unbounded `runAllTimers` for polling or recursively scheduled tasks. Advance a bounded interval or run only currently pending timers as appropriate. Do not enable fake timers for unrelated I/O integration tests.

```js
const { afterEach, expect, jest: jestApi, test } = require('@jest/globals');
afterEach(() => {
  jestApi.clearAllTimers();
  jestApi.useRealTimers();
  jestApi.restoreAllMocks();
});
test('finishes a delayed promise exactly once', async () => {
  jestApi.useFakeTimers();
  const finished = jestApi.fn();
  const work = new Promise(resolve => setTimeout(resolve, 25)).then(finished);
  expect(finished).not.toHaveBeenCalled();
  await jestApi.advanceTimersByTimeAsync(25);
  await work;
  expect(finished).toHaveBeenCalledTimes(1);
  expect(jestApi.getTimerCount()).toBe(0);
});
```

The CommonJS example aliases the imported `jest` API to `jestApi` because Jest 29 injects a `jest` wrapper parameter. A top-level `const jest` would redeclare that binding. TypeScript/ESM examples use explicit imports.

See the complete reminder and cancellation example. Refer to [Jest 29.7 mock and timer APIs](https://jestjs.io/docs/29.7/jest-object) and [ESM mocking](https://jestjs.io/docs/29.7/ecmascript-modules) before adopting a version-sensitive API.
