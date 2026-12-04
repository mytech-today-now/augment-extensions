# Bridge Events and Lifecycle

Use this rule when code calls a Cordova or plugin API, handles app backgrounding, restores user state, or shares logic between browser and native targets.

## Wait for the bridge

Cordova loads its JavaScript and native code separately. Register device-dependent initialization on the document's `deviceready` event. Do not call `window.cordova`, a plugin namespace, or a device API during module evaluation or assume `DOMContentLoaded` means the native bridge is ready. Cordova documents `deviceready` as a special event: a listener registered after it has fired is invoked immediately.

Keep web-only initialization separate from bridge-dependent setup. Feature-detect optional plugin APIs at the boundary and show an understandable unsupported or unavailable state. Do not treat a missing plugin as success or as evidence that a browser test failed.

## Treat plugin operations as asynchronous and fallible

- Read the exact plugin version's API contract. Some APIs use success and error callbacks, some return promises, and some expose both native events and callbacks.
- Handle permission denial, user cancellation, unavailable hardware, unsupported platform, malformed native results, bridge errors, and timeouts where the plugin contract permits them.
- Keep UI state pending only while useful, prevent duplicate requests where appropriate, and let users retry safely.
- Validate and normalize plugin output before it enters application state. Avoid assuming native values are well formed or equivalent across platforms.
- Do not hide plugin failures with broad empty catches, fake values, or success-shaped fallbacks. Log a safe diagnostic and show a recoverable UI state.
- Keep payloads small and avoid frequent synchronous work on the WebView thread. Batch only when it preserves the plugin's documented timing and error behavior.

## Model pause and resume as signals

Cordova exposes `pause` and `resume` document events, but they are not exact, durable mirrors of native callbacks. Use them to save and reconcile user-relevant state, stop or restart work according to the feature contract, and refresh permissions or connectivity when needed. Keep persistence minimal and never put credentials or private data into an unprotected web store merely to survive backgrounding.

Android can destroy an app's Activity and WebView while the app is backgrounded. A returning process can be recreated, and in-memory JavaScript state is not automatically restored. Persist a small validated checkpoint if the user needs it. Ensure the app can also start fresh when saved state is absent, stale, malformed, or unavailable.

Avoid relying on one lifecycle sequence for every platform or plugin. Test cold launch, background and foreground, OS interruption, activity recreation where applicable, and cancellation of a plugin that opens a native screen.

## Keep platform boundaries explicit

Wrap platform-specific plugin details behind a small application-owned adapter only when more than one target needs it. Preserve each platform's meaningful error distinctions in the adapter. Do not make `navigator`, `window.cordova`, or a plugin global look available in web unit tests unless the test intentionally supplies a narrow fake.

## References

See [Cordova events](../sources.md#apache-cordova), the [Android lifecycle guide](../sources.md#apache-cordova), and the plugin's versioned API documentation. Sources checked 2026-12-04.
