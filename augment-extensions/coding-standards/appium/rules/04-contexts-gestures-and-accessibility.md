# 04. Contexts, Gestures, and Accessibility

Appium drivers can automate native applications, web content, and hybrid applications. Available contexts and commands depend on the active driver, platform, browser or WebView, and client library.

## Switch contexts from observed state

- Ask the driver for available contexts and wait for the expected context to appear before switching.
- Do not assume a web context name, timing, or number of WebViews is identical across drivers or platforms.
- Keep native and web locators separate. A selector that works in one context may be unsupported in another.
- Switch back to a known native context before continuing native-only operations when the driver requires it.
- When a context is missing, collect driver and server diagnostics before adding arbitrary sleeps or retry loops.

The Appium context API is implemented by drivers that support it. It extends the standard WebDriver command set and does not guarantee that every application exposes a web context.

Pseudocode for a hybrid test should wait for the context and restore a known state:

```text
contexts = wait_for_expected_contexts(driver, bounded_limit)
web_context = select_documented_web_context(contexts)
switch_context(driver, web_context)
try:
    assert_expected_web_content(driver)
finally:
    switch_context(driver, known_native_context)
```

## Use the least brittle interaction

Prefer a semantic element action for buttons, fields, and other controls. For a physical touch sequence, first check whether W3C Actions expresses the required behavior in the selected client and driver. Use a `mobile:` extension only when the exact driver documents the command and its arguments.

- Avoid using fixed coordinates for ordinary controls.
- Keep gesture target bounds away from system gesture edges unless the test explicitly covers those edges.
- Verify orientation, safe areas, display density, keyboard state, and scroll container assumptions on each target.
- Do not rely on removed or deprecated touch APIs copied from old examples.
- Make multi-touch and long-press timing explicit and verify it on the supported platform matrix.

## Treat permissions and system UI as platform-specific

Decide whether a test checks first-run permission UX, the app behavior after a permission decision, or a later system flow. Avoid auto-accept settings when the product behavior under test includes the prompt. Use driver-documented reset and permission mechanisms only for the versions that support them. Keep permission state isolated between cases.

## Test accessibility as a product behavior

Use Appium selectors to check that required accessible identifiers and state are exposed, but do not treat those checks as a complete accessibility audit. Add platform-native accessibility checks where supported, and manually evaluate critical flows with the assistive technologies and device configurations in the project's support matrix.

- Check accessible name, role, state, focus order, and action for important controls.
- Test dynamic text, text scaling, contrast, and error announcements where relevant.
- Keep the test's identifier contract aligned with the accessible interface rather than adding invisible automation-only structure by default.
- Record which automated audit, simulator or emulator, physical device, and assistive technology were actually used.

Sources: [Appium contexts and gestures](../sources.md#sessions-capabilities-contexts-and-gestures), [driver documentation](../sources.md#platform-drivers), [Android accessibility](../sources.md#protocol-and-platform-accessibility), and [Apple accessibility audits](../sources.md#protocol-and-platform-accessibility).
