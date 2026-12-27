# Rendering, providers, and state

Use `render` to mount the component tree whose user-visible behavior matters. For RNTL v14, await `render` before querying. Prefer the `screen` object for assertions against the current rendered tree, or capture query helpers from the awaited render result when that makes a focused test easier to read.

## Add shared providers deliberately

When many tests need the same context providers, define a local custom render wrapper and pass it through the `wrapper` render option. Keep the wrapper specific to the consuming project. Create fresh provider values for each test, and allow individual tests to override the values relevant to their scenario.

Do not hide important inputs in a global wrapper. A test should make visible the user, permissions, locale, feature flags, navigation state, or other context that determines the observed behavior.

When defining a custom render helper:

- Use the application's real provider boundary.
- Supply fresh values for each test.
- Let a test override the context that drives its scenario.

## Assert outcomes, not component internals

Prefer rendered roles, names, text, state, and visible outcomes over checking component props, hook internals, or private state. A component test should fail when a user-visible contract is broken, while remaining stable if implementation details are refactored.

Use `renderHook` only when a hook has behavior that is not meaningfully exercised through a component. In RNTL v14, await `renderHook` and await its `rerender` and `unmount` methods. Match the hook API to the project's RNTL version.

## Keep rendered trees focused

Render the smallest real component boundary that proves the behavior. Keep nested child components real when their interaction is part of the assertion. Substitute only an external boundary that is unavailable or nondeterministic in the Node test environment.

When a full screen is useful, provide realistic, synthetic state through the app's normal providers. Avoid building a duplicate app shell in each test or mocking the screen's own event handlers.

RNTL v14 rendering is asynchronous and already coordinates React updates through its internal `act` handling. Do not wrap every render or event in another `act` call. Use `act` directly only for updates initiated outside RNTL helpers, following the matching version's guidance.

Keep the render and query sequence visible in the test:

```tsx
await render(<ProfileScreen />);

expect(screen.getByRole('header', { name: 'Profile' })).toBeOnTheScreen();
```

See the [render API](https://oss.callstack.com/react-native-testing-library/docs/api/render) and [screen API](https://oss.callstack.com/react-native-testing-library/docs/api/screen).
