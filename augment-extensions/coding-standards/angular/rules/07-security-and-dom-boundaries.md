# Security and DOM boundaries

Use this rule when rendering external content, binding URLs or styles, accessing browser APIs, or integrating third-party DOM code.

## Preserve Angular's template protections

- Use interpolation and standard property bindings for untrusted values. Angular escapes text and sanitizes supported HTML, URL, and style contexts.
- Treat each binding context differently. A value that is safe as text may not be safe as a URL, HTML fragment, style, or resource URL that loads executable content.
- Do not place untrusted values into executable resource locations such as script sources. Use a reviewed allowlist and server controls for destinations the user can influence.
- Avoid `innerHTML`, direct DOM writes, and dynamic template compilation for user-controlled content. Prefer text rendering or a carefully designed content renderer.
- Keep sanitization close to the trust boundary and retain the provenance of trusted content. Sanitization is contextual, not a general cleanup function.

Why: Cross-site scripting can expose session data or perform actions as the user. Escaping text alone does not secure every browser context.

Verify rendering with hostile test values in text, URL, style, and HTML contexts. Review the final DOM and network behavior, not only the TypeScript type.

Render an untrusted string as text when rich HTML is not a product requirement:

```html
<p>{{ untrustedComment }}</p>
```

## Treat sanitizer bypasses as security-sensitive code

- Do not call `bypassSecurityTrustHtml`, `bypassSecurityTrustUrl`, `bypassSecurityTrustResourceUrl`, or related bypass APIs to silence a warning or render arbitrary content.
- If a bypass is necessary for a reviewed integration, document the exact source, context, validation, owner, and threat model next to it. Accept only content created or validated by a trusted boundary with a narrow contract.
- Keep the bypass scope small and add tests that reject hostile input. Revisit it when the source or renderer changes.
- Do not confuse Angular's `SafeValue` wrapper with proof that a value is globally safe. A value trusted for one context is not automatically safe in another.

Common failure: converting an untrusted URL into a trusted resource URL because the browser rejects it. The fix is a validated allowlist and a correct resource contract, not a blanket bypass.

Keep any reviewed trust boundary explicit and narrow:

```ts
// Only call a bypass after validating trusted, application-owned content for this exact context.
const trustedContent = sanitizer.bypassSecurityTrustHtml(validatedApplicationContent);
```

## Constrain direct DOM and browser APIs

- Prefer Angular templates, bindings, host APIs, and injected platform abstractions over global `document` or `window` access.
- When direct DOM integration is required, isolate it in a directive or component boundary, avoid unsafe HTML writes, and clean up listeners and widget resources.
- Guard browser-only behavior when code can run during SSR. Do not read `localStorage`, viewport state, or browser globals during server rendering without an explicit platform boundary.
- Keep Content Security Policy and Trusted Types aligned with the application's deployment and third-party scripts. Do not weaken them to accommodate an unreviewed integration.

Verify DOM integrations under the browser and SSR paths the project actually supports. Test that cleanup runs and that server output matches what the client hydrates.

## Protect secrets and access decisions

Anything shipped to the browser can be inspected. Keep credentials, private keys, and authorization decisions on trusted server systems. Use least-privilege APIs and avoid logging sensitive values in interceptors or error handlers.
