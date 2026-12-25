# Deployment and Operations

Use this rule for the production WSGI entry point, debug behavior, worker assumptions, proxies, logs, and operational checks. Match the consumer's hosting documentation. See sources 1, 2, 16 to 19 in `sources.md`.

## Production Serving

- Do not use Flask's built-in development server, interactive debugger, or reloader to serve production traffic. Use the WSGI server or hosting platform selected by the project.
- Keep the WSGI import target and factory invocation aligned with the app layout and deployment command. Verify the same entry point in a clean environment.
- Do not prescribe a specific WSGI server or worker model without inspecting the platform and current application requirements.
- Keep debug mode disabled for production. Inject production configuration through the deployment's approved secret and environment mechanisms.
- Review the installed Flask, Werkzeug, Jinja, extension, Python, and server versions together. Do not infer compatibility from Flask's version alone.

## Workers and Shared State

- Treat a process, thread, or async worker as an isolation boundary. Module-level mutable state is not a shared database and may diverge across workers or restarts.
- Use the application's selected external store for shared state, queues, locks, or durable sessions when needed. Keep those services optional and project-specific.
- Set request, connection, and job timeouts in the layer that owns them. Consider graceful shutdown, worker recycling, and job visibility for the actual server.
- Avoid creating long-lived background threads during module import or app factory execution unless the platform explicitly manages their lifecycle.

## Proxy and Host Configuration

- Configure trusted host validation at the application or fronting layer. Flask 3.1 documents `TRUSTED_HOSTS`; verify that setting exists in the consumer's installed release.
- Use `ProxyFix` only behind the proxy that sets the relevant headers. Configure each trusted count to match the actual chain and ensure the edge proxy replaces untrusted client-supplied values.
- Verify scheme, host, client address, and prefix behavior using the deployment's real proxy topology before generating external links, secure cookies, redirects, or audit records from those values.
- Do not rely on a local test client to prove the hosting platform's header sanitization.

## Logging and Operational Signals

- Configure logging early enough to control the handlers used by the application. Follow the process manager or platform's log collection and retention policy.
- Log event context that helps investigation, but exclude passwords, session cookies, authorization headers, secret values, and unnecessary personal data.
- Keep client error messages separate from internal exception details. Use the project's error reporting tool if one is already configured.
- Add health checks, metrics, tracing, and alerts through the existing operations platform. Do not add a new telemetry service just because Flask exposes hooks.
- Check startup, readiness, shutdown, database connectivity, queue health, and proxy behavior using deployment-specific operational checks.

## Change Checklist

- Verify the actual WSGI server and app entry point.
- Confirm debug, host, proxy, TLS, worker, timeout, and logging settings for the target environment.
- Keep local development commands separate from production commands.
- Report which checks ran locally and which still require the actual deployment platform.
