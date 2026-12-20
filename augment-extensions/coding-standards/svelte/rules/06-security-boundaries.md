# Security boundaries

## Keep user content as text by default

Ordinary Svelte text interpolation is escaped for HTML text output. Preserve that default for names, labels, messages, and server-provided values. The {@html ...} tag inserts raw HTML and bypasses normal text escaping. Treat it as a dangerous sink: use it only for content that is fully trusted or processed by a maintained sanitizer with an appropriate allowlist. Never render unsanitized user or API content with it.

Do not assume that escaping text makes an arbitrary value safe in every context. URL attributes, CSS, scripts, event input, and raw HTML have different rules. Prefer Svelte bindings and trusted functions over string-built markup or dynamic handler code.

## Validate URL destinations

Escaping an href does not make a destination trustworthy. Parse and validate untrusted URLs against the application's allowed protocols, hosts, and path rules before rendering or navigating. Reject schemes such as javascript: unless the application has a specific, reviewed reason to permit a scheme. Apply the same policy to redirects, image or media sources, and CSS resource URLs.

Keep destinations as URLs or structured data rather than concatenating untrusted fragments into markup. Test allowed and rejected cases, including encoded input and unexpected schemes.

## Treat events and form data as untrusted

TypeScript event types and Svelte component contracts help developers, but they do not validate runtime input. Validate form values, API responses, component data crossing an untrusted boundary, and data restored from browser storage. Apply authorization and validation on the server for any operation with security impact.

Use textContent or framework text interpolation for ordinary text. Avoid assigning user-controlled values to innerHTML, inline styles, dynamic component names, or executable URLs.

## Protect secrets and server-only data

Never place private credentials in client component props, public environment variables, generated markup, or client bundles. In SvelteKit, use its documented server-only environment modules and server execution boundaries. In other Svelte setups, follow the host application's server and build configuration. Svelte core itself does not define a secret-management system.

When server rendering is enabled, review both the initial HTML and serialized hydration data. A value rendered to the browser is public even if it originated on the server.

## Related rules

- For data isolation and rendered output, see [Rendering, SSR, and performance](07-rendering-ssr-and-performance.md).
- For input handling and validation feedback, see [State, lifecycle, and asynchronous flows](04-state-lifecycle-and-async-flows.md).
