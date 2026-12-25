# Optional Integrations and Async Behavior

Use this rule when a Flask application touches persistence, migrations, caches, task queues, or asynchronous work. These systems are not Flask requirements. See sources 5, 8, 9, 16, and 17 in `sources.md`.

## Follow the Existing Integration

- Inspect installed packages, initialization order, application factory hooks, transaction boundaries, test fixtures, and deployment configuration before changing an integration.
- Do not assume Flask-SQLAlchemy, Flask-Migrate, SQLAlchemy, Redis, Celery, RQ, or any other package exists. Use only dependencies declared by the consuming project.
- Keep database sessions and transactions within the project's request or job boundary. Commit only at the owner layer defined by the current application, and roll back or close resources on failure.
- Keep schema changes in the project's migration tool. Do not perform implicit schema mutation during a normal request or app startup unless that behavior is an established, reviewed contract.
- Treat cache values as derived data with a documented invalidation and privacy policy. Do not use a cache as the authority for identity or permission unless the design explicitly makes it so.
- Make external calls bounded with the project's timeout, retry, cancellation, and observability conventions. Avoid holding a database transaction open while waiting on an unrelated network service.

## Background Work

- Keep request handling bounded. For expensive or durable work, use a task system that the application already operates and document how failures, retries, idempotency, and user-visible status work.
- Pass validated data and stable identifiers to a job. Do not serialize a Flask request proxy, application context proxy, open connection, or secret-bearing request object into a queue message.
- Make jobs safe to retry when the queue can redeliver them. Do not assume exactly-once delivery.
- Use the current Flask CLI or factory application context pattern required by the existing worker integration. Context availability does not make request-only state available in a job.

## Async Views

Flask async support is version and installation dependent. The current 3.1.x docs describe coroutine routes when the async extra is installed. Flask remains a WSGI application: an async view uses an event loop for that request, but a worker remains occupied for the request-response cycle.

- Confirm the project's Flask version, async extra, WSGI server, extension compatibility, and actual concurrent I/O needs before converting a view to `async def`.
- Use `await` only with awaitable APIs. A blocking database driver or network client still blocks the thread.
- Do not assume async makes CPU-bound work faster or increases request concurrency for the selected WSGI deployment.
- Do not launch unawaited `asyncio.create_task` work from a view and expect it to survive after the view returns. Use the project's maintained job queue for durable background work.
- Test cancellation, exception propagation, extension behavior, and response cleanup with the selected stack.

## Change Checklist

- Verify a package is already installed and supported before using its API.
- Keep transaction, context, cleanup, and retry ownership explicit.
- Use background workers for durable work rather than abandoned request tasks.
- Describe dependency and runtime prerequisites in examples without adding them to the Augx CLI.
