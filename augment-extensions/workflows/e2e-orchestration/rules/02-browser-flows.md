# Build Reliable Browser Flows

Browser tests should follow meaningful user actions and verify user-visible outcomes. Keep interactions resilient to layout and implementation changes while preserving the consuming project's conventions.

## Choose resilient selectors

Prefer selectors in this order when the application's framework supports them:

1. Accessible role and name that a user can perceive, such as a button named "Place order".
2. Label, placeholder, or other accessible description associated with the control.
3. A stable, documented test contract such as a dedicated test ID when semantic selectors are unavailable or ambiguous.

Avoid selectors tied to styling classes, DOM depth, generated IDs, or incidental text. Do not make a test pass by selecting a hidden or disabled control when the scenario requires an available user action. Treat a test ID as a maintained interface and change it with the same care as other test-facing contracts.

## Synchronize on state

Wait for the observable state that matters: a named heading, enabled control, completed navigation, updated summary, visible error, or expected response. Prefer the framework's retrying assertion or state wait over a fixed sleep.

```text
Illustrative pseudocode, not executable in a specific test runner
open the checkout page in an isolated browser context
wait until the accessible heading "Review your order" is visible
activate the button named "Place order"
wait until the confirmation message appears
assert the confirmation names the synthetic order
```

A short bounded timeout can expose a slow or unavailable dependency. Do not extend timeouts broadly to hide a synchronization error. Record the environment and timing evidence if a wait expires.

## Isolate a user session

- Create a fresh browser context or equivalent session per test or isolated worker.
- Seed only the state required for the scenario and use unique synthetic identifiers.
- Set viewport, locale, timezone, permissions, and feature flags explicitly when they affect expected behavior.
- Avoid shared cookies, mutable accounts, order-dependent setup, and hidden coupling to prior tests.
- Clean up created state even when navigation or assertions fail.

## Assert the user outcome

Check the result that matters to a user: confirmation, updated content, useful validation feedback, access denial, or a recoverable failure state. A successful page load or click alone is not sufficient. Assert only relevant text and state so harmless copy or layout changes do not obscure behavior regressions.

For the selected journey, cover applicable:

- Initial, loading, empty, success, error, and retry states.
- Navigation and browser back behavior when it affects the workflow.
- Keyboard operation and focus behavior when accessibility or keyboard use is in scope.
- Relevant viewport changes when the product supports responsive layouts.
- Disabled, repeated, or duplicate submissions when they affect correctness.

Do not try to prove every state in one long end-to-end test. Split scenarios at meaningful user outcomes and keep the setup easy to diagnose.

## Capture useful and safe evidence

When a flow fails, use available console output, network request details, traces, screenshots, and timing data to narrow the boundary. Remove authentication material, personal data, payment details, and other sensitive values before storing artifacts. Retain evidence according to the consuming project's access and retention rules.

The [fictional browser checkout](../examples/fictional-browser-checkout-flow.md) demonstrates these ideas without selecting a browser framework.
