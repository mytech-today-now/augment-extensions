# Testing, Accessibility, and Diagnostics

Use this rule when planning verification, reporting results, reviewing user-facing behavior, or investigating a Cordova-only failure.

## Layer tests by the behavior they can prove

- Test pure business logic, validation, formatting, and adapters with the project's existing unit test framework. Keep device globals out of unrelated unit tests.
- Use a browser environment or Cordova browser platform for web UI, navigation within the app, layout, and logic that has no native dependency. Record which browser and platform package were used.
- Use Android emulators and iOS simulators to cover native packaging, basic bridge integration, platform permission flows, supported OS versions, and plugin behavior where the simulator implements it.
- Use physical devices for sensors, camera and media, biometrics, background and process restoration, push notifications, vendor WebViews, hardware availability, and other device-specific behavior.
- Exercise upgrade paths and a clean install when platform or plugin packages, permission declarations, app identity, or generated files change.
- Keep a support matrix that maps each claimed platform and OS version to the test run and evidence. Do not turn an untested platform into a supported one by inference.

A passing web unit suite or browser-platform run does not prove a native plugin works, that an OS permission behaves correctly, that background state survives process death, or that a signed store artifact can be installed.

## Test accessibility on the actual interaction surface

Build semantic HTML controls with labels, logical focus order, visible focus, sufficient contrast, scalable text, and status announcements. Support keyboard or switch access where the target platform provides it. Avoid conveying state by color alone and respect platform text-size and motion preferences.

Run the project's accessibility automation against the WebView where useful, then inspect the app with VoiceOver on iOS and TalkBack on Android. Check native plugin dialogs and permission prompts as well as the web content. Automated checks cannot establish a good screen-reader sequence or accessible hardware flow by themselves. Use the accessibility requirements that apply to the consuming project; WCAG 2.2 is a useful web-content reference, not a complete native platform audit.

## Measure performance and collect useful diagnostics

- Measure startup, rendering, memory, CPU, network, and bridge-call volume on supported devices with representative data. A desktop browser benchmark is not a mobile WebView performance result.
- Keep expensive work off the main interaction path. Check large serialization payloads, repeated native calls, listeners left after a screen closes, and timers or network requests that continue after pause.
- Use Cordova and platform tools such as `cordova info`, `cordova requirements`, Android logcat, WebView inspection, Xcode device logs, and crash diagnostics when available. State exactly which evidence you captured.
- Log a safe error code, platform, plugin version, operation, and correlation context only when needed. Redact user data, secrets, full payloads, and identifiers before storing or sharing logs.
- Reproduce a failure on a supported platform and version before attributing it to a Cordova core or plugin defect. Preserve the exact build logs and environment manifest for follow-up.

Start with Cordova's project summary when it is available, then collect platform-specific logs from the relevant emulator or device:

```sh
cordova info
cordova requirements
```

Review the output before sharing it. Remove secrets, personal data, local paths, and unnecessary identifiers.

## Report evidence accurately

Name the test layer, operating system or browser, Cordova CLI and platform versions, plugin versions, and hardware where relevant. Label source inspection, unit tests, browser tests, simulator runs, device tests, and release-delivery checks separately. Mark missing checks as not run or not verified.

## References

See the Cordova [CLI workflow](../sources.md#apache-cordova), [Android accessibility testing](../sources.md#android), [Apple accessibility](../sources.md#apple-platforms), and [WCAG 2.2](../sources.md#web-accessibility). Sources checked 2026-12-04.
