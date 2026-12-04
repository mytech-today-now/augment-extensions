# WebView Content Security

Use this rule when handling navigation, remote APIs, third-party scripts, embedded pages, user-provided text, plugin access, or secrets.

## Protect the privileged WebView

Code that runs in Cordova's main WebView may be able to call installed plugins. Do not load untrusted executable content into that context. This includes remote pages, third-party advertisements, untrusted iframes, dynamically injected scripts, and attacker-controlled HTML. A content injection bug can become a native capability abuse path.

Keep external web destinations in the system browser or an appropriately isolated browser surface. If using an in-app browser plugin, verify its own current documentation, origin isolation, message bridge configuration, and platform support. Do not assume it has the same authority or security boundary on every platform.

Render user-controlled content as text or use a maintained sanitizer appropriate to the content model. Prefer safe DOM APIs and context-aware encoding. Do not write a homegrown HTML or JavaScript sanitizer. Treat deep links, redirect targets, query parameters, imported HTML, and plugin results as untrusted inputs.

## Use each Cordova control for its actual purpose

- `<access>` controls network access for applicable requests. Cordova notes that it does not cover every request type on Android and iOS, including some media and WebSocket traffic.
- `<allow-navigation>` controls top-level WebView navigation. Broad navigation rules can keep external content inside the plugin-enabled WebView. Cordova documents platform quirks, so verify the selected platform.
- `<allow-intent>` allows selected links to be handed to the operating system. Keep it to schemes and destinations the application uses. Cordova documents that `allow-navigation` can take precedence over `allow-intent`.
- Content Security Policy controls resource sources in HTML. Include the policy in each navigable HTML page or the shared application shell, according to the app architecture. Include only the schemes and origins required by the tested Cordova WebView and application.

These controls are complementary. Do not use a permissive `*` rule, a broad `allow-navigation`, or a CSP wildcard as a quick fix for a broken plugin. Cordova's security and allow-list pages use different wording for default navigation behavior. Do not promise a universal default. Inspect the generated configuration and test navigation and requests on each target platform version.

Prefer HTTPS and explicit origin allowlists. Keep development proxies and test origins out of production policy. Do not enable cleartext traffic, `unsafe-eval`, or `unsafe-inline` unless a reviewed dependency requires it; document the exact exception and scope it narrowly. Re-test after changing plugins, WebView versions, or build configuration.

## Keep secrets and sensitive data out of shipped content

Everything packaged in a mobile application can be inspected. Do not ship private API credentials, signing keys, service account secrets, or privileged authorization tokens in JavaScript, HTML, source maps, `config.xml`, plugin variables, app resources, or logs. A client-side key is not made secret by obfuscation or by being stored in a native wrapper. Move privileged operations behind a server that authenticates users and authorizes each action.

Avoid logging message bodies, tokens, personal data, precise location, device identifiers, or full plugin results. Redact diagnostic fields and verify release logging separately from debug builds.

## References

See Cordova's [allow-list guide](../sources.md#apache-cordova), [security guide](../sources.md#apache-cordova), and [configuration reference](../sources.md#apache-cordova). Sources checked 2026-12-04.
