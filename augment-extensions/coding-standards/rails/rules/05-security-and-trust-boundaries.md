# Security and Trust Boundaries

Use this rule for browser sessions, cookies, request forgery, authentication integrations, uploads, redirects, secrets, and external input. Rails provides important defaults, but the application must verify how its installed version and deployment use them. See sources 6, 7, 10, and 11 in `sources.md`.

## Sessions, cookies, and CSRF

- Inspect the configured Rails session store and cookie settings. Treat session data as sensitive even when the selected store encrypts or signs it. Keep credentials, access tokens, and unnecessarily large or private records out of client-side cookies.
- Configure cookie `Secure`, `HttpOnly`, and `SameSite` behavior for the actual HTTPS, subdomain, cross-site, and authentication flows. Verify framework defaults and browser behavior for the supported versions.
- Keep session and signing secrets outside source control. Use the Rails credentials or deployment secret mechanism already selected by the project, and plan key rotation across every process that reads the cookie.
- Keep CSRF protection enabled for browser-authenticated state changes. Use Rails form helpers and authenticity tokens. Do not disable protection globally to make a test, webhook, or API request succeed.
- Give machine-to-machine endpoints an explicit authentication and CSRF policy that matches the client model. A JSON content type or CORS response does not establish identity or permission.
- Test session renewal, logout, cookie flags, and denied cross-site state changes when the application has a custom authentication flow.

## Authentication and authorization boundaries

- Rails framework components and optional authentication or policy packages are distinct. Use the project's installed integration or built-in feature and check its supported version.
- Authenticate the caller, then authorize the requested action and record. Apply checks on reads and writes, not only in navigation or controller callbacks that can be skipped.
- Scope database lookups by the authorized user, account, or tenant when that is the application's ownership model. Test object-level access with another principal's identifier.
- Recheck permission before serving exports, attachments, cached private data, job results, and Action Cable broadcasts.
- Use a policy, authorization helper, or service only when it matches the existing application design. Do not assume Rails alone defines the application's business permissions.

## Uploads and downloads

- Active Storage is an optional Rails component that requires an application service configuration. Verify the selected storage backend, access policy, retention, and deployment credentials before changing attachment behavior.
- Treat the file name, declared content type, and extension as untrusted. Validate the expected size and allowed content, and consider parser, decompression, malware, and downstream processing risks.
- Store private files using the application's protected path. Authorize each download and avoid exposing a public object URL when access is meant to be private.
- Use generated server-side names where storage paths, collisions, or privacy matter. Never use an uploaded path directly as a filesystem destination.
- Test missing, oversized, unexpected, malformed, and unauthorized file requests. Keep test files synthetic and small.

## Redirects, HTML, and external requests

- Use local route helpers for routine redirects. Validate any user-provided destination against an explicit allowlist or the installed Rails version's documented safe redirect support.
- Preserve HTML escaping and an explicit Content Security Policy. Do not mark untrusted output safe or allow broad script sources to silence a rendering issue.
- Validate outbound URLs and apply network timeouts and destination restrictions when the application fetches user-controlled URLs. Consider server-side request forgery and redirect chains.
- Keep secrets and private user data out of exception pages, logs, URLs, analytics, and background-job arguments unless the data flow is required and protected.
- Confirm request size, rate limits, proxy headers, and host validation at the application and edge layers that actually receive traffic.

On Rails versions that support `expect`, declare the permitted shape at the request boundary:

```ruby
params.expect(article: [:title, :body])
```
