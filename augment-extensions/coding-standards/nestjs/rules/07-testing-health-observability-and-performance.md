# Testing, Health, Observability, and Performance

Test through the boundaries that can actually fail: pure behavior, Nest dependency resolution, request lifecycle, adapter behavior, and deployment health. Use the project's own runner, build, and service fixtures.

## Test features at useful levels

- Unit-test pure rules and application providers without booting HTTP when direct construction provides a clear test.
- Use Nest's testing module when module wiring, provider tokens, scopes, or dependency overrides are part of the behavior.
- Create an application through the configured adapter for end-to-end tests of validation, guards, status codes, serialization, and exception mapping.
- Replace outbound services with test providers. Use a real database, broker, or remote test service only when a test specifically verifies that integration and can provision an isolated instance.
- Close the application and any owned resources after tests. Keep tests independent of order and shared mutable singleton state.

Nest testing APIs do not require a specific runner. `@nestjs/testing`, a runner such as the project's configured Jest or Vitest version, and an HTTP client such as Supertest are separate choices. Adapt examples to the lockfile and adapter. Do not add a test library merely because an example shows it.

Test successful and invalid inputs, authentication and authorization, unknown fields, error shapes, sensitive-field exclusion, and adapter-specific behavior. For async operations, test rejection, timeout, retry bounds, cancellation, and duplicate delivery when those cases are part of the contract.

## Separate liveness from readiness

Define health endpoints only for consumers that use them. Liveness asks whether the process can continue; it should not fail solely because a recoverable dependency is unavailable. Readiness asks whether this instance can safely receive traffic and can check required dependencies with short timeouts. Avoid expensive checks on every probe.

`@nestjs/terminus` is an optional health-check integration. A small application can expose health behavior without it. Keep public responses minimal and send detailed dependency diagnostics to protected logs or metrics.

## Instrument framework boundaries

Use the application's logging and tracing provider. A Nest interceptor can measure handler duration or attach correlation context, while exception handling can capture failures. Configure the adapter and process logger consistently so startup, shutdown, middleware, and route errors are observable. Do not log credentials, tokens, full request bodies, or secrets.

Track outcomes, latency, saturation, dependency failures, and shutdown duration using the instrumentation already deployed. Avoid high-cardinality metric labels such as raw user IDs, request IDs, or full URLs with identifiers.

## Measure before optimizing

Keep common providers singleton-scoped and stateless unless a measured requirement justifies another scope. Request scope can propagate through dependent providers and add allocation and resolution work. Avoid unnecessary global interceptors, duplicated serialization, synchronous blocking work, and unbounded response mapping.

Profile with representative traffic and the deployed adapter before introducing caches or concurrency. Bound database pools and external clients according to process and replica counts. Keep backpressure and payload limits explicit for streaming or large file workloads. Treat platform-specific optimizations as conditional on measured evidence.
