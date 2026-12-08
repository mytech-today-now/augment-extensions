# Forms, routing, and accessibility

Use this rule when building data entry, navigation, or interactive state that users must operate with different input methods and assistive technologies.

## Choose one form model

- Prefer reactive forms when the form has nontrivial validation, dynamic controls, reusable fields, or tests that benefit from explicit model state.
- Template-driven forms can fit a small form whose state and behavior remain simple. Keep the template as the clear owner when using this approach.
- Do not maintain a separate writable value beside a `FormControl` unless there is an intentional conversion boundary. Subscribe or derive from the form when another API needs its value.
- Validate at the client for useful feedback and validate again at the server for correctness and security. Client validation is not an authorization boundary.
- Show errors after the user has had a reasonable chance to enter data, connect each message to its control, and retain the user's values when correcting an error.

Why: Mixing form paradigms or duplicating values produces stale submissions and confusing validation state. The right model depends on form complexity and the application's existing style.

Verify required, invalid, pending, disabled, and successful submission behavior. Ensure keyboard users can find each error and correct the associated field.

Keep the label and validation message in the accessible control relationship:

```html
<label for="email">Email address</label>
<input id="email" type="email" [formControl]="email"
       [attr.aria-describedby]="email.invalid && email.touched ? 'email-error' : null">
@if (email.invalid && email.touched) {
  <p id="email-error">Enter a valid email address.</p>
}
```

## Route through the router

- Use Angular Router links for application navigation so browser history, keyboard behavior, and route state remain coherent.
- Lazy load route features when it helps the initial bundle or feature ownership. Avoid making every route lazy by default without measuring or a clear boundary.
- Keep route guards and resolvers focused on navigation decisions and loading needs. A client-side guard improves navigation flow but cannot secure server data or replace server authorization.
- Handle direct navigation, browser back and forward, unknown routes, and loading or error outcomes.
- Keep unsaved-change prompts and redirects consistent with the project's routing conventions.

Verify route entry and exit behavior, deep links, history navigation, and any role-dependent content using server-side authorization as the source of permission.

## Preserve semantic and accessible interaction

- Prefer native HTML elements with their built-in keyboard and accessibility behavior. Add ARIA only when native semantics do not express the component contract.
- Associate visible labels with form controls. Use accessible names for buttons and links, and keep focus order aligned with visual and task order.
- Report asynchronous status and actionable validation errors through appropriate live regions without moving focus unexpectedly.
- Support keyboard operation, visible focus, reduced motion, zoom, text scaling, and adequate contrast according to the project's accessibility requirements.
- For custom widgets, implement the full expected keyboard interaction and focus management. Do not use a clickable `div` as a shortcut for a button.

Verify with keyboard-only interaction, a screen reader where available, DOM and accessibility checks, and manual review of realistic form errors. Automated accessibility checks help find issues but do not establish conformance on their own.
