# Async state and timers

Model the state a person sees while an asynchronous operation is pending, successful, or failed. Trigger the operation through the component's actual user action, then await the resulting view. Do not treat a resolved mock promise alone as proof that the UI updated correctly.

## Prefer queries that wait for the outcome

For an element expected to appear after state changes, await its `findBy*` query. For disappearance, use `waitForElementToBeRemoved` only when the element exists at the start of the wait. Use `waitFor` for a repeated assertion that has no direct asynchronous query.

An RNTL `waitFor` callback is retried until it stops throwing or the timeout is reached. Put an assertion that throws when unmet inside the callback. Returning `false` or another value does not make it retry. Perform the interaction or other side effect before `waitFor`, since the callback may run more than once.

Avoid fixed sleeps and timing guesses. They make fast runs slower and slow runs flaky. Await an observable state transition and keep any timeout bounded to the product behavior under test.

When a test involves asynchronous UI:

- Trigger the work through the component's real user action.
- Await the observable result with an async query or a focused retrying assertion.
- Keep side effects outside a `waitFor` callback.
- Restore fake timers and observe rejected promises.

Wait for the result the person should see, and perform the action before any retrying assertion:

```tsx
await user.press(screen.getByRole('button', { name: 'Refresh' }));
expect(await screen.findByText('Updated')).toBeOnTheScreen();
```

## Coordinate promises and timers

Return or await promises from `userEvent`, RNTL v14 `fireEvent`, `render`, `renderHook`, `rerender`, and `unmount`. When the component schedules work through a timer, prefer a fake clock when it makes the scenario deterministic. Coordinate fake timers with `userEvent.setup({ advanceTimers })` where required by the installed version, and restore real timers after the test.

Do not mix a pending real timer with a fake-timer assertion. Avoid globally increasing timeouts to hide unawaited work. Ensure rejected promises are observed and assert the visible error state rather than logging or swallowing the failure.

## Diagnose async failures

First inspect the query role, label, and current tree with `screen.debug()` when needed. Then verify the action was awaited, the mock resolved or rejected as intended, and the assertion waits for the user-visible result. Do not place multiple unrelated expectations in a retrying callback.

See [async utilities](https://oss.callstack.com/react-native-testing-library/docs/api/misc/async) and [common mistakes](https://oss.callstack.com/react-native-testing-library/docs/guides/common-mistakes).
