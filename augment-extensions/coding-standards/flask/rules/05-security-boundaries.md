# Security Boundaries

Use this rule for browser sessions, identity, authorization, CSRF, host and proxy data, CORS, uploads, and request resource limits. Flask does not replace application authorization or deployment controls. See sources 7, 10, 13, 14, and 18 to 21 in `sources.md`.

## Sessions and Cookies

- Flask's default session stores signed cookie data. Signing detects unauthorized changes but does not make the contents secret. Keep credentials, tokens, private records, and other sensitive values out of the cookie.
- Configure `SECRET_KEY` from a strong secret managed outside source control. Never use a public or example value in a real environment.
- Set session cookie flags according to the real HTTPS and browser flow. `Secure` requires HTTPS; `HttpOnly` limits script access; `SameSite` affects cross-site requests and may affect legitimate flows.
- Use Flask's session interface for the app session rather than reading and writing the raw cookie manually.
- Flask 3.1 added `SECRET_KEY_FALLBACKS` for built-in cookie key rotation. Check support in the consumer version and in every extension that uses the key before relying on it.
- Treat non-session cookies as separate security decisions and set their attributes explicitly.

## Authentication, Authorization, and CSRF

- Verify the user's identity before acting as that user. Then check permission for the specific operation and resource on every request.
- Never use successful input validation as evidence of permission. An identifier can be well-formed and still refer to another user's record.
- Protect browser-authenticated state-changing requests from CSRF using the project's installed form or token mechanism. Flask's core routing and session support do not by themselves add form CSRF validation.
- If the project uses an optional CSRF or authentication extension, follow the version already installed and test its integration with every relevant form and API route.
- Do not disable CSRF globally to make a test or JSON route pass. Define an explicit route policy and use the project's supported token or alternate client-authentication design.
- Treat CORS as a browser cross-origin policy, not authentication or authorization. Allow only the origins, methods, and headers the application needs.

## Hosts and Reverse Proxies

- Define the accepted public hostnames in the application or trusted fronting layer. Flask 3.1 added `TRUSTED_HOSTS`; check the project's version and configuration before using it.
- Do not assume `SERVER_NAME` restricts inbound hosts on all Flask releases. The 3.1 release notes changed its request matching behavior.
- Use forwarded headers only when requests pass through a known proxy that removes or replaces client-supplied forwarded values.
- Configure Werkzeug `ProxyFix` with the exact number of trusted proxies for each forwarded header. Do not copy a sample count without confirming the real chain.
- Verify the hosting platform's TLS termination, host handling, client IP forwarding, URL prefix, and health check contract before changing proxy behavior.

## Uploads and Resource Limits

- Enforce request and per-file size limits appropriate to the application and infrastructure. Flask has global and, in supported releases, per-request controls; verify the installed version and proxy limits.
- Check the upload's required type, size, and application policy. A filename suffix alone does not prove file contents are safe.
- If a filename becomes a storage name, use the established safe-name helper and still generate a server-controlled unique name where collisions or privacy matter.
- Store uploads outside executable or public paths unless the design specifically calls for public content. Authorize each later read or download.
- Consider decompression, parser, image, archive, and downstream processing limits when the application handles complex files.
- Test missing files, empty filenames, oversized requests, disallowed types, duplicate names, and traversal attempts.

## Change Checklist

- Identify which layer owns identity, authorization, CSRF, host checking, proxy trust, CORS, and upload policy.
- Verify release-specific Flask settings before using them.
- Keep secrets and sensitive session data out of logs, templates, and signed client cookies.
- Test both allowed and denied cases without calling a denied result a validation error.
