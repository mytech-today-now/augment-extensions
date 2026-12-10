# Routes, Actions, and Errors

Treat every route handler, API route, and Server Action as a request boundary. Framework routing does not validate values or authorize the caller on its own.

## Match the request API to the router

- App Router Route Handlers live in `route.ts` or `route.js` under `app/` and use the Web `Request` and `Response` interfaces.
- Pages Router API routes live under `pages/api/` and use the Pages Router request and response APIs.
- Do not place a `route.ts` beside a `page.tsx` for the same segment. Check the full route tree and rewrites before adding an endpoint.
- Export only the HTTP methods the endpoint supports. Use safe methods for reads and require a mutation method for state changes.
- Define response status, content type, cache policy, and error shape deliberately. Do not return an internal exception or stack trace to the caller.

## Validate input at runtime

Parse and validate query strings, path parameters, headers, cookies, JSON bodies, multipart values, and `FormData` at the server boundary. Enforce size, length, type, and allowed-value limits before using input. A TypeScript type, HTML input constraint, or hidden form field is not runtime validation.

Reject malformed input with a predictable client error. Preserve field-level validation details needed to correct a form, but do not include secrets or implementation details. Validate data again in the data-access layer when it can be reached through another entry point.

## Recheck authorization for every operation

Server Actions can be invoked through framework-generated request surfaces. Treat each exported action like a public endpoint, even when its identifier is not visible in application code. Verify the current user's identity and permission inside the action or the trusted data-access layer before reading or mutating protected data. Never authorize based only on client props, hidden inputs, UI visibility, route middleware, or a previous page check.

Keep GET and other safe methods free of mutations. Use the project's CSRF and cookie policy for state-changing requests, and check Next.js's current Server Action origin protections when proxies or custom host routing are involved. Built-in request checks do not replace authentication and authorization.

## Handle redirects and failures deliberately

Use the router's supported redirect and not-found helpers for its current version. Validate a user-supplied redirect destination against a safe internal path or explicit allowlist. Never redirect to an arbitrary external URL based only on query input.

Separate expected outcomes such as invalid form values, missing resources, and denied access from unexpected failures. Return a suitable status and a safe message for expected outcomes. Log unexpected errors on the server through the project's approved logger, with secrets and personal data removed. Use route error boundaries for recovery UI and retain a correlation identifier when the system already provides one.

Do not perform mutations as render side effects. Put writes, logout operations, cookie changes, and cache invalidation in the appropriate action or handler and test retries and repeated submissions.
