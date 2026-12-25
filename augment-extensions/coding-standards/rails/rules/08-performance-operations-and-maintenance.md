# Performance, Operations, and Maintenance

Use this rule for performance, production settings, diagnostics, deployment, and ongoing maintenance. Verify behavior against the Rails release and the actual production topology. See sources 1 to 4, 11, and 23 in `sources.md`.

## Measure performance

- Establish a representative request, job, or query and measure it before optimizing. Include realistic row counts and the production database family when query behavior matters.
- Inspect SQL count and duration, response time, allocations, memory, and queue delay with the application's existing instrumentation. Avoid optimizing from a development-only dataset.
- Check for N+1 queries in controller, serializer, and template paths. Preload only the associations needed by the response and verify that eager loading has not changed result cardinality or memory use.
- Bound collection responses and batch work. Avoid unbounded `all`, large in-memory transforms, synchronous remote calls, and long-lived transactions in request paths.
- Use caching only after measuring the bottleneck and defining invalidation and tenant isolation.

## Production configuration and deployments

- Inspect `config/environments/production.rb`, credentials, database and queue configuration, asset build, health checks, and deployment manifests before changing runtime settings.
- Confirm host validation, TLS termination, proxy trust, cookie security, request limits, and Content Security Policy at the layer that owns each behavior. Do not copy a proxy count or public hostname from an unrelated environment.
- Size database connection pools for web and worker concurrency together. Confirm that processes release connections on completion and that the pool does not exceed the database's available connections.
- Coordinate schema changes with application deploy order. Use the selected rollback or forward-fix policy and keep running versions compatible during staged changes.
- Verify asset compilation and static asset serving in the actual deployment path. Local development serving is not evidence that production assets are packaged or reachable.
- Keep background workers, web processes, and scheduled tasks separately observable when the architecture uses them. Do not assume one process topology for every Rails application.

## Logging and observability

- Use the project's configured Rails logger and instrumentation. Include enough context to diagnose failures without recording credentials, tokens, session cookies, full request bodies, or private user data.
- Review parameter filters and any custom logging, tracing, error-reporting, or audit integration before changing a request boundary.
- Prefer stable event names and structured fields when supported by the application's logging stack. Keep personal data and high-cardinality values out of metric labels.
- Distinguish an application error from a dependency outage, timeout, queue delay, database saturation, and user cancellation in telemetry.
- Verify instrumentation behavior against the production adapter and sampling policy. An event emitted locally is not evidence that an external collector receives it.

## Maintenance and upgrade review

- Keep Rails and Ruby support declarations, dependency locks, CI, and deployed runtimes aligned. Check security advisories and upstream maintenance status during planned upgrades.
- Review dependency changes for framework compatibility, native extensions, adapter behavior, and transitive security updates.
- Preserve reproducible builds and operational runbooks for migrations, asset compilation, worker restarts, and rollback or forward-fix procedures where applicable.
- Re-run the test, lint, static analysis, dependency audit, and deployment checks already selected by the consuming project. Do not add generic commands that the project does not support.
- Record which environments, database engines, and service integrations were actually exercised. A passing unit suite does not verify production topology or third-party service behavior.

Use bounded batches when processing a deliberately scoped collection:

```ruby
Article.find_each(batch_size: 500) { |article| export(article) }
```
