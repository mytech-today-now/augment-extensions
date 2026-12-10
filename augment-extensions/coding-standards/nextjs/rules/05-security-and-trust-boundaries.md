# Security and Trust Boundaries

Treat the browser, request fields, route parameters, cookies, headers, form bodies, external responses, and user-generated content as untrusted. Next.js features help render and route requests, but authorization, validation, and data minimization remain application responsibilities.

## Protect secrets and public configuration

- Keep secrets in server-only environment variables or the project's secret store. Do not render them, log them, pass them as component props, or include them in a URL.
- Variables prefixed with `NEXT_PUBLIC_` are intended for client access and are inlined into browser assets at build time. Never put credentials or private endpoints behind this prefix.
- Avoid returning a complete session, database row, or internal API response to a Client Component. Select public fields before serializing props.
- For runtime configuration, distinguish values baked into a build from values read when a server process handles a request. Use the current version's documented runtime pattern.
- Keep `.env` files, deployment credentials, and machine-specific endpoints out of source control and examples.

## Constrain untrusted URLs and outbound requests

Do not pass user-controlled URLs directly to server `fetch`, image loaders, or redirect helpers. Where a feature must accept a destination, parse it, require an expected scheme, and match a narrowly defined host or path allowlist. Reject local, private, link-local, and metadata-service destinations. Apply request timeouts, response size limits, and redirect rules according to the project's approved network policy.

Account for redirects and DNS resolution when the server fetches user-selected hosts. Do not assume that checking a string prefix or blocking only `localhost` prevents server-side request forgery. If the project uses `next/image` with remote sources, configure narrow `remotePatterns`; do not enable local IP optimization or broad wildcard hosts without a reviewed need.

## Render HTML and navigation safely

React escapes ordinary text values, but that does not make arbitrary HTML, URL schemes, or redirect targets safe. Avoid `dangerouslySetInnerHTML` for user-controlled content. If rich HTML is a product requirement, sanitize it with the project's maintained policy, restrict allowed markup and URLs, and test the sanitization boundary.

Construct internal links from validated route values. Reject `javascript:` and other unexpected schemes where only web navigation is intended. Treat `href`, form destinations, Open Graph data, and metadata values as output contexts that need validation.

## Keep authorization in the trusted data path

Check identity and permission as close as practical to each protected read or write. A proxy or middleware can reject obvious traffic early, but route handlers, Server Actions, and data-access functions still need authoritative checks. Do not trust a role, user ID, tenant ID, or ownership claim supplied by the browser.

Use platform-specific proxy or middleware conventions only when supported by the installed version. In Next.js 16, `middleware` is renamed to `proxy`; do not apply that naming to a different version without checking its upgrade documentation. Keep edge or proxy logic small and avoid moving all authorization into a routing hook.

## Review security-sensitive framework configuration

Review Content Security Policy, image source allowlists, Server Action origins, request size limits, cookie attributes, and logging settings in the context of the deployed application. Keep production defaults restrictive. Security headers and framework safeguards are defense in depth, not a substitute for per-request checks and runtime validation.
