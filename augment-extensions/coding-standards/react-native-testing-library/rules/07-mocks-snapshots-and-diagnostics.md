# Mocks, snapshots, and diagnostics

Keep the behavior central to a test real. Mock a network service, unavailable native module, clock, or external storage boundary when the test needs deterministic control or cannot run that platform dependency in Node. Prefer an injected service boundary when the application already provides one.

## Keep mocks narrow

- Return synthetic values that represent the scenario under test.
- Exercise success, empty, pending, and failure behavior where they are meaningful product states.
- Reset mock implementations and call history between tests.
- Avoid broad module mocks that replace the component or library whose behavior the test is meant to verify.
- Follow current package documentation for native-module mocks; do not copy internal paths from another React Native version without checking them.
- Do not call live APIs, real storage, accounts, or device services from a component test.

Keep the mock at the service boundary and assert the visible result:

```tsx
const loadProfile = jest.fn().mockResolvedValue({ displayName: 'Sample User' });

await render(<ProfileScreen loadProfile={loadProfile} />);
expect(await screen.findByText('Sample User')).toBeOnTheScreen();
expect(loadProfile).toHaveBeenCalledTimes(1);
```

Navigation, storage, and platform APIs can be mocked at the narrow boundary when they are not the subject of the assertion. Keep navigation state and provider values explicit if routing or authorization decisions affect the rendered result.

## Use snapshots sparingly

A snapshot records renderer output; it does not explain an expected interaction or prove native rendering. Use a small snapshot only when the serialized structure itself is a stable, reviewed contract. Prefer role, label, visible text, state, and event-result assertions for behavior. Do not approve broad snapshot updates without reviewing what changed.

## Make failures useful

Use `screen.debug()` or RNTL's supported diagnostics when a query fails. Keep test names focused on the user outcome and avoid logging private application data. Assert both meaningful results and relevant service calls, but do not let a service mock substitute for the visible result.

Check the project's Jest and general React guidance for broad mock policy, test organization, coverage, and CI behavior. This module only adds RNTL-specific choices.
