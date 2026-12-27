# 02. Sessions, Capabilities, and Lifecycle

Treat each WebDriver session as owned state with an explicit start, use, and teardown path. The exact capabilities and app reset behavior depend on the selected driver and client.

## Create sessions with reviewed capabilities

- Provide the W3C platform information and Appium automation name required by the current Appium server.
- Prefix Appium-specific capabilities with `appium:` unless the selected server or provider documents a different supported envelope.
- Read driver documentation for app, device, platform version, signing, ports, reset, and browser capabilities.
- Keep capabilities immutable for the session lifetime. Use a driver Settings API only when that driver documents a runtime-adjustable setting.
- Separate server options from session capabilities. A client session must not be assumed to configure server security or install a driver.
- Validate capabilities at the test boundary and fail with a readable diagnostic before allocating a scarce device when required inputs are missing.

The Appium server recognizes `platformName` and `appium:automationName` as required session capabilities. Driver-specific behavior and additional supported values remain owned by the driver. Current capability rules are linked in [sources.md](../sources.md#sessions-capabilities-contexts-and-gestures).

## Choose app setup and reset behavior deliberately

Decide whether a case installs, launches, terminates, or preserves app state. Do not use a reset flag as a general cleanup shortcut. Server validation treats `appium:noReset` and `appium:fullReset` as mutually exclusive, while the driver defines the actual lifecycle effects.

- Prefer isolated test accounts and explicit fixture data over shared production-like state.
- Choose whether to preserve app data based on the behavior under test, and record that choice in the test setup.
- Keep app artifacts available to the Appium server host. A path visible to a remote client is not necessarily visible to the server or provider.
- Use synthetic test builds and data. Keep signing credentials and customer artifacts outside the repository.
- Treat OS permission prompts and app first-launch state as test inputs. Reset only what the case owns.

## Guarantee teardown

Use the test framework's teardown, fixture finalizer, or `finally` construct so every successfully created session is closed after assertions, unexpected errors, and cancellation. If session creation fails before a driver handle exists, report the failure without pretending teardown happened. Also clean up temporary app artifacts and server-side resources according to their owner.

Language-neutral lifecycle outline:

```text
driver = create_session(reviewed_capabilities)
try:
    perform_one_test_behavior(driver)
    assert_the_user_visible_result(driver)
finally:
    close_session(driver)
```

Avoid sharing a live driver object across unrelated tests. A retry that creates a replacement session must first establish what happened to the previous session and its device allocation.

## Set timeouts by responsibility

WebDriver defines implicit, page-load, and script timeouts. Appium exposes a command timeout for supported drivers and contexts. Client-side explicit waits are commonly provided by the chosen client or test library. These values have different owners and units.

- Set explicit upper bounds for session creation and each test operation.
- Prefer a condition-based wait for a visible state transition over sleeping for a fixed duration.
- Keep implicit waits conservative and avoid combining them with explicit polling unless the client documents the resulting behavior.
- Do not use an Appium command timeout as a substitute for a test-level deadline or CI job timeout.
- Include the failed operation and relevant state in timeout diagnostics without dumping sensitive screen content.

Sources: [capabilities](../sources.md#sessions-capabilities-contexts-and-gestures), [WebDriver sessions and timeouts](../sources.md#protocol-and-platform-accessibility), and [Appium WebDriver endpoints](../sources.md#sessions-capabilities-contexts-and-gestures).
