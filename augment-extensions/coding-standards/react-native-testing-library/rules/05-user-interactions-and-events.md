# User interactions and events

Use `userEvent` for interactions it supports, such as pressing a control or entering text. Its interaction helpers model a more realistic sequence of events than directly invoking a handler. Create a `userEvent.setup()` instance in the test and await each interaction for RNTL v14.

```tsx
const user = userEvent.setup();
await render(<SearchForm />);
await user.type(screen.getByRole('textbox', { name: 'Search' }), 'coffee');
await user.press(screen.getByRole('button', { name: 'Search' }));
expect(await screen.findByText('Results for coffee')).toBeOnTheScreen();
```

Prefer the role and name that describe the control. Keep data entry, presses, and assertions in the normal test flow so the action that caused a result is clear.

For each interaction test:

- Create a `userEvent.setup()` instance for the scenario.
- Await supported typing, pressing, and scrolling interactions.
- Assert the rendered result or a meaningful callback contract after the interaction.
- Use `fireEvent` only for event shapes or handler boundaries that `userEvent` does not cover.

## Use `fireEvent` for the right boundary

Use `fireEvent` when `userEvent` does not support the event, when the test must supply a specific native event payload, or when an event handler is intentionally attached to a composite component. RNTL v14 `fireEvent` and its helpers are asynchronous, so await them.

Do not use `fireEvent` as a shorter replacement for a supported user interaction. It can call an event handler without modeling the full user sequence. When testing a direct host event, target the element that owns that handler and supply the documented payload shape.

Keep event behavior assertions at the visible boundary when possible. If a callback is itself the contract, assert the meaningful arguments after the user action. Avoid asserting incidental event object fields that the component does not promise to consume.

Do not add arbitrary `act` wrappers around `render`, `userEvent`, or `fireEvent`; RNTL already coordinates those updates. Verify the versioned RNTL event documentation before reusing a snippet from another major.

See [User Event](https://oss.callstack.com/react-native-testing-library/docs/api/events/user-event) and [Fire Event](https://oss.callstack.com/react-native-testing-library/docs/api/events/fire-event).
