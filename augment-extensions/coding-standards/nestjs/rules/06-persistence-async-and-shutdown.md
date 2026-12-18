# Persistence, Asynchronous Work, and Shutdown

Nest organizes dependencies, but it does not decide which database, transaction model, external client, or background worker an application needs. Keep those choices behind clear provider boundaries and use the consuming project's existing infrastructure.

## Put persistence behind an owned provider

Keep controllers unaware of database clients. An application provider should coordinate the operation and depend on a repository or persistence provider owned by the feature or its data module. Use an explicit injection token for interface-shaped dependencies. A shared database module should export only the connection or adapter contract that its consumers need.

Choose transaction ownership around one business operation. The provider that coordinates the operation should make its transaction boundary clear, including which reads and writes participate. Avoid transactions that span slow network calls. If a workflow needs consistency across services, use an explicit idempotent process, outbox, or compensation strategy that matches the system rather than assuming one local database transaction covers it.

Map driver and persistence errors to application errors at the owning boundary. Do not expose SQL, driver diagnostics, connection strings, or entity internals from a controller. Keep ORM decorators and generated clients conditional on the selected data stack.

## Make external calls bounded

Inject outbound clients behind a provider so configuration, timeouts, retries, and tests have one owner. Set finite deadlines and response-size limits where the client supports them. Retry only operations that are safe to repeat, and bound attempts with backoff and jitter when appropriate. Do not retry authorization failures or malformed requests as if they were transient.

Await work that determines the HTTP result. Do not use `void somePromise()` to detach errors from the request. Move durable, long-running work to a queue or worker when the application needs retries, independent scaling, or survival beyond one process. Queue packages, scheduling modules, and distributed brokers are optional integrations.

## Design provider lifecycle

Create a long-lived client once in its owning provider or module when the client is safe to share. Use the lifecycle hooks supported by the installed Nest version to initialize and close owned connections. Do not create sockets, clients, timers, or background jobs in constructors.

Shutdown hooks for operating-system signals are opt-in through the application bootstrap. Enable them when the deployment sends signals and the application must drain work or close resources. Stop accepting new work, finish or cancel bounded in-flight work, and close owned clients within the platform's termination deadline. Keep shutdown operations idempotent and safe when startup only partially completed.

Nest documents platform limitations for shutdown signals, including limited behavior on Windows. Verify the actual deployment runtime and test the signal path it uses. Framework hooks complement the process manager; they do not keep an unresponsive process alive or guarantee work completion after a forced termination.

## Keep readiness and work ownership clear

Separate a simple process liveness check from readiness checks for dependencies required to serve traffic. A database outage should usually make readiness fail, not liveness, because restarting the process does not repair the database. Set bounded dependency checks and avoid returning internal hostnames, credentials, or detailed diagnostics to public callers.

Give every scheduled or background task one explicit owner and stop path. Prevent duplicate execution across replicas unless the selected scheduler or queue provides distributed coordination. Record failures and retries through the application's established observability path.
