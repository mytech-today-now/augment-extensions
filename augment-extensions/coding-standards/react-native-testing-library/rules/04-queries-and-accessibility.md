# Queries and accessibility

Choose queries that describe how a person identifies the control or content. Prefer `getByRole` with an accessible name, `getByLabelText`, and visible text queries where appropriate. RNTL derives these matches from the rendered React Native host tree and its accessibility-related props.

## Select the query variant by expected state

| Query | Use | Behavior |
|---|---|---|
| `getBy*` | One match should exist now | Returns one match, throws for no match or multiple matches |
| `queryBy*` | An element should be absent | Returns `null` for no match, throws for multiple matches |
| `findBy*` | One match will appear asynchronously | Returns a promise, retries until one match appears or the query times out |
| `getAllBy*` or `findAllBy*` | Multiple matches are expected | Returns all matches, with `findAllBy*` waiting for asynchronous appearance |

Use `queryBy*` only when asserting absence. Use `findBy*` instead of combining `waitFor` with `getBy*` when waiting for an element to appear. Read a query failure as useful evidence: it reports missing or ambiguous semantics in the rendered tree.

For each assertion, choose the query based on the expected state:

- Use `getBy*` when the target should exist now.
- Use `queryBy*` to prove the target is absent.
- Use `findBy*` when the target should appear after asynchronous work.

## Prefer meaningful roles and labels

Give interactive controls roles and accessible names that match their use. Query the button, textbox, alert, selected state, or label a person can perceive. Assert accessible state only when it represents a product requirement.

RNTL can inspect roles, labels, hints, values, and state exposed by React Native props. A passing query proves that these properties exist in the simulated rendered tree. It does not prove what VoiceOver or TalkBack announces on a device.

## Use test IDs as a fallback

Use `testID` when a stable semantic, label, placeholder, or visible-text query cannot express the intended target, such as a non-semantic canvas or an otherwise indistinguishable repeated region. Keep the ID intentional and app-owned. Avoid adding test IDs to every element or using them as a shortcut when a role or label should exist.

Do not query by a component implementation name, private prop, or renderer tree shape. Such selectors make tests brittle and do not express the user's task.

Choose and assert a control through its user-facing role and name:

```tsx
await render(<SaveButton onSave={save} />);

await user.press(screen.getByRole('button', { name: 'Save changes' }));
expect(save).toHaveBeenCalledTimes(1);
```

This checks the rendered accessibility contract. It does not prove how a screen reader announces the control on a device.

See the [query guide](https://oss.callstack.com/react-native-testing-library/docs/guides/how-to-query), [query API](https://oss.callstack.com/react-native-testing-library/docs/api/queries), and [accessibility helpers](https://oss.callstack.com/react-native-testing-library/docs/api/misc/accessibility).
