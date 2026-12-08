# HTTP, validation, and errors

Use this rule when calling APIs, consuming external data, or presenting network outcomes to users.

## Keep network access behind a data boundary

- Use the project's configured `HttpClient` and interceptors. Keep request construction and response mapping in a feature data service or a clear API adapter rather than scattering URLs through templates.
- Type the response as `unknown` when it crosses a trust boundary. `http.get<SomeType>()` is a compile-time assertion and does not inspect the JSON at runtime.
- Validate shape, required fields, ranges, and identifiers before treating external data as an internal model. Return a useful domain error when the response is malformed.
- Keep client API paths and environments in the project's configuration mechanism. Do not hardcode private endpoints, tokens, or credentials into browser code.
- Remember that an `HttpClient` observable is cold: each subscription sends a request. Share or cache results only when there is a defined freshness and invalidation policy.

Why: Network data may be stale, malformed, or controlled by an untrusted party. TypeScript types disappear at runtime and cannot validate a response.

Verify decoding with valid, malformed, missing-field, and unexpected-value fixtures. Confirm that a failing response does not become a misleading successful empty result.

Start from `unknown` and validate before exposing the response to the feature:

```ts
return this.http.get<unknown>('/api/catalog').pipe(map(parseCatalogItems));
```

## Model failures the user can act on

- Distinguish validation errors, expected not-found or conflict outcomes, authentication and authorization outcomes, network failures, and unexpected server errors where the product needs different behavior.
- Show a concise, accessible message and the next useful action. Keep stack traces, server internals, and sensitive response bodies out of user-facing messages.
- Handle errors at the boundary that can add context or offer recovery. A global interceptor is appropriate for cross-cutting behavior, not as a replacement for feature-specific states.
- Decide whether retry is safe for the operation. Bound retries, use backoff when appropriate, and avoid repeating non-idempotent writes without an idempotency contract.
- Keep telemetry useful but remove secrets, personal data, and sensitive request bodies before recording.

Verify loading, empty, offline, timeout, malformed response, and server error states. Test retry and duplicate-submit behavior against the actual operation semantics.

## Cancel obsolete reads and protect server boundaries

- Use stream composition such as `switchMap` for search or route reads whose previous request is no longer relevant. `HttpClient` aborts the request when its subscription is cancelled.
- Do not assume browser CORS behavior protects server-side rendering. Angular's SSR HTTP backend can make server requests without browser CORS enforcement; validate user-controlled server request targets against an allowlist.
- Keep server authorization and data validation authoritative. Browser state and route guards are not proof that a request is permitted.
- Treat `firstValueFrom` and `lastValueFrom` deliberately with abortable or never-completing sources. Ensure the application handles cancellation and termination semantics.

Verify cancellation using a controlled test backend and ensure stale responses cannot overwrite the current view. For SSR, test request isolation and allowed origins without relying on browser CORS checks.
