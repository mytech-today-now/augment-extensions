# 03. Locators, Waits, and Test Design

Design tests around the behavior a user can observe. Keep selectors stable enough to survive layout changes while still identifying the intended control.

## Prefer semantic, app-owned selectors

- Ask the application team for stable accessibility identifiers or another supported test identifier for controls that automation must locate.
- Prefer a unique semantic selector supported by the active driver. Check how that driver maps accessibility IDs, resource IDs, labels, and web locators on each target platform.
- Use visible text when the text itself is part of the expected product behavior, not as an accidental implementation identifier.
- Use class or hierarchy details only when they are stable and their meaning is clear in the project.
- Keep coordinate taps and swipes for cases where element-based interaction cannot express the real interaction. Isolate coordinates and document orientation, inset, display, and layout assumptions.
- Avoid long XPath expressions or selectors tied to generated indexes when a stable semantic identifier can be added.

Accessibility identifiers help both automation and assistive technologies only when the application exposes the right accessible name, role, state, and actions. A test identifier does not prove that a control is understandable or operable with accessibility services.

## Use abstractions to reduce duplication

Page objects, screen objects, and other abstractions are optional. Use one only when it makes repeated interaction clearer or gives the test suite a useful shared contract.

- Keep selectors and low-level interactions close to the screen abstraction that owns them.
- Keep scenario intent and user-visible assertions in the test.
- Avoid a generic abstraction layer that hides which platform command or context a test is using.
- Keep cross-platform abstractions small. Expose meaningful platform differences rather than silently making one platform behave like another.
- Prefer reusable setup helpers for common app state, while preserving independent test behavior.

## Wait for observable state

Mobile apps render asynchronously and may transition through system UI, network work, animations, and background operations. Wait for the condition that establishes readiness for the next action.

```text
wait_until_visible(accessibility_id="checkout.submit", timeout=bounded_limit)
tap(accessibility_id="checkout.submit")
wait_until_visible(accessibility_id="checkout.confirmation", timeout=bounded_limit)
assert_text(accessibility_id="checkout.confirmation", equals="Order received")
```

- Use the selected client or test framework's supported explicit wait mechanism.
- Bound every wait and choose a timeout based on the project environment and operation.
- Poll for a meaningful condition such as visibility, enabled state, expected text, or a known context.
- Capture useful state on timeout, while applying the project's data-redaction rules.
- Use a fixed delay only when a real time interval is part of the behavior or no observable event exists, and explain why.

## Keep retries narrow

Do not wrap a whole test in repeated execution to hide a race, stale locator, app crash, or incorrect expectation. If a runner supports retries, use them only for an identified transient infrastructure failure, retain the first failure, and report retry rate separately from pass rate. A retry must not make a failed product assertion count as reliable evidence.

Sources: [Appium clients and drivers](../sources.md#appium-architecture-setup-and-compatibility), [platform drivers](../sources.md#platform-drivers), and [WebDriver](../sources.md#protocol-and-platform-accessibility).
