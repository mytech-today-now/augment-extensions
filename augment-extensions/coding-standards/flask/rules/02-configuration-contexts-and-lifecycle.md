# Configuration, Contexts, and Lifecycle

Use this rule for application settings, request-local state, context proxies, resource cleanup, and concurrent work. See sources 2, 7 to 9, and 15 in `sources.md`.

## Configuration Boundaries

- Trace where each setting comes from and which environment owns it before changing configuration loading.
- Keep non-secret defaults and environment-specific settings in the project's existing config layer. Load secrets from the approved secret store or runtime environment and keep them out of source, logs, examples, and client responses.
- Do not use a development secret key in an environment that signs real sessions. Generate a long random secret using the project's approved mechanism.
- Do not assume `.env` loading is enabled. Flask CLI dotenv behavior depends on optional tooling and command usage. Production startup should use the deployment's explicit environment configuration.
- Make debug and reloader behavior explicit for the local development workflow. Never expose the interactive debugger to untrusted users.
- Verify configuration key names and defaults against the project's Flask release. Flask 3.1 added settings such as `TRUSTED_HOSTS` and `SECRET_KEY_FALLBACKS`; older installations may not support them.

## Context-Local Proxies

`current_app`, `g`, `request`, and `session` are context-local proxies, not ordinary process-wide globals. Flask pushes contexts while handling requests and registered CLI commands.

- Access request proxies only while their required context is active.
- Use `current_app` in reusable code rather than importing a global application object into modules that may be loaded by a factory.
- Use `g` for values scoped to the current application context, such as a connection cache that is cleaned up at teardown. It is not cross-request storage.
- Store durable state in the existing database, session, or other project-owned store, not in `g` or a module-level mutable object.
- A request proxy belongs to the worker context that owns it. Do not pass `request`, `session`, or `g` into a different thread, task, or background job. Pass the minimal validated values needed by that work.

```python
from flask import g


def get_request_resource():
    if "resource" not in g:
        g.resource = open_project_resource()
    return g.resource


def close_request_resource(error=None):
    resource = g.pop("resource", None)
    if resource is not None:
        resource.close()
```

In a real project, `open_project_resource` represents its existing resource factory. Register cleanup with the lifecycle hook appropriate to the selected resource and ensure cleanup is safe when setup failed partway through.

## Teardown and Request Lifecycle

- Understand which hook owns the work: request hooks, response hooks, error handlers, or teardown handlers have different guarantees.
- Teardown handlers run when contexts are popped, including after errors. They are for releasing resources, not for deciding the response or hiding failures.
- Make cleanup idempotent and tolerate a resource that was never initialized.
- Avoid request-time mutation of application-wide settings or registration. Under multiple workers, such changes are not a reliable shared-state mechanism.
- Do not retain context-local values after the request ends. Capture ordinary immutable data if a later operation needs it.

## Change Checklist

- Identify the context required by every proxy access.
- Decide whether state is request-local, app-context-local, session state, or durable application data.
- Confirm failure paths release resources.
- Test context-bound helpers with the client when request dispatch matters. A manually pushed context does not exercise the full request lifecycle.
