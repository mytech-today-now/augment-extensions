# State, routing, and async flows

Use this rule when deciding where state lives, loading data, or coordinating a form or screen across multiple states.

## Keep state with its owner

- Keep transient state local to the component that owns the interaction.
- Lift state to a common parent when multiple sibling components must coordinate.
- Use app-level provide/inject or a state library when there are real shared consumers and an explicit ownership model. Pinia is optional, not a Vue core requirement.
- Avoid parallel copies of the same source of truth. If a value is derived, prefer a computed view.
- In SSR applications, create request-specific app and store instances. Do not place user-specific reactive data in a process-wide module singleton.

## Keep URL state conditional on routing needs

Vue Router is optional. If the project uses a router, keep navigable state such as selected records, filters, or pagination in a shareable URL when that matches the product behavior. Parse and validate route parameters before using them as domain values.

Keep route guards focused on navigation policy. Keep data loading and display state in an owner with clear cancellation and error behavior. Do not add a router to a project that does not need client-side routing.

## Model asynchronous states explicitly

Represent relevant states such as idle, loading, success, empty, validation failure, and request failure. Do not use one Boolean to represent several independent conditions.

- Disable duplicate submissions only while the current action is in progress and restore the control on every outcome.
- Preserve user input when a recoverable request fails.
- Distinguish an empty successful response from a failed or not-yet-started request.
- Explain what the user can do next when an error can be retried or corrected.
- Cancel or ignore stale requests when inputs change or the owning view is removed.

## Forms and validation

Use native form controls and browser constraints where they fit the requirement. Validate client input to guide the user, then validate again at the trusted server or API boundary. A TypeScript annotation does not validate submitted or fetched data at runtime.

Keep field values, validation results, and submission status as separate concerns. Associate each error with the relevant field, preserve values after a correctable error, and announce submission outcomes in an accessible status region when appropriate.

Choose a form library only when its schema, nested data, field-array, or coordination features solve a real current need. Keep the library's version and validation adapter aligned with the project.

## Example: model visible request states

Keep the union aligned with the states the screen actually renders. Add domain data to success and an actionable message to error where the product needs them.

```ts
type LoadState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'empty' }
  | { status: 'success'; value: T }
  | { status: 'error'; message: string }
```
