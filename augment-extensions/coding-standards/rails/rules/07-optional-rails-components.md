# Optional Rails Components and Integrations

Use this rule only when the consuming application includes the relevant Rails component, adapter, or gem. Rails component defaults and adapter semantics can change by version and configuration. See sources 18 to 22 in `sources.md`.

## Background jobs

- Active Job provides a Rails job interface. A queue adapter, worker process, persistence model, retry policy, and delivery guarantees depend on configuration and adapter versions.
- Check the configured adapter and worker topology before changing queue names, concurrency, retry behavior, priorities, or deployment process counts.
- Design jobs to tolerate retries and duplicate execution where the adapter can redeliver work. Use idempotency keys or durable state transitions for side effects that must not repeat.
- Pass the smallest stable arguments needed to perform work. Re-fetch mutable records inside the job, handle deleted records deliberately, and authorize sensitive work at execution time when needed.
- Avoid assuming an enqueue is durable merely because `perform_later` returned. Verify the backend's persistence and failure behavior.

## Mailers and delivery

- Treat Action Mailer as a message composition and delivery integration. Configure transport, credentials, sender domains, retries, and worker behavior in the application's environment policy.
- Test generated message content and delivery scheduling with test facilities. Never send real messages from a default test run.
- Escape user-controlled data in HTML mail templates and provide text alternatives when the product requires them.
- Avoid placing sensitive values in subject lines, tracking links, or logs. Use absolute URL configuration that matches each deployed environment.
- Decide whether delivery is synchronous or queued based on the application's availability and user-response contract.

## Caching

- Identify the configured cache store, namespace, expiration behavior, and deployment sharing model. A process-local development cache does not prove production cache semantics.
- Use stable keys containing every input that affects the result, including data version or locale when relevant. Define invalidation when the underlying data changes.
- Do not share private rendered fragments across users or tenants unless the cache key and authorization boundary guarantee isolation.
- Test cache hits, expiration, invalidation, and empty or stale values when those behaviors affect correctness. Clear or namespace cache state in tests.
- Measure the read and invalidation path before adding caches. Stale or cross-tenant data can be more harmful than a slower query.

## Storage and realtime features

- Active Storage requires a configured service and may depend on cloud credentials or local storage. Validate upload policy and authorize every private download.
- Action Cable requires a configured adapter and connection topology. Authorize both the connection and each channel subscription; do not treat an opaque stream name as permission.
- Check whether broadcast payloads contain private data and whether reconnects, retries, and multiple server instances affect delivery.
- Do not assume a local test adapter verifies production storage durability, CDN access, realtime fan-out, or retention behavior.

## APIs and external services

- Use the API serializers, versioning, and error contract already present. Rails can render JSON but does not select a schema or authorize a resource automatically.
- Put network calls behind the application's existing client or integration boundary. Configure bounded connect/read timeouts, response validation, and safe retry behavior.
- Do not retry non-idempotent requests without an idempotency strategy. Avoid retry storms and ensure retries respect caller deadlines.
- Treat callbacks, webhooks, and inbound email as untrusted requests. Verify signatures with the provider's documented method, prevent replay where needed, and validate the payload before acting.
- Optional packages such as authentication, authorization, serializers, database adapters, and observability tools are not dependencies of this module. Inspect the lockfile before using their APIs.

Enqueue only through the queue adapter configured by the application:

```ruby
DeliverDigestJob.perform_later(user.id)
```
