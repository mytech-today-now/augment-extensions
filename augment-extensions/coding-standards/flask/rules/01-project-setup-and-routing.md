# Project Setup and Routing

Use this rule when changing how a Flask application is created, configured during setup, or connected to routes. Follow the repository's existing package layout and entry point. See sources 4 to 7 and 10 in `sources.md`.

## Inspect Before Changing

- Find the current WSGI import target, CLI `--app` target, factory, configuration loader, blueprint registration, and route tests.
- Read the dependency lock before using a decorator, configuration key, extension method, or response behavior whose availability varies by release.
- Prefer a narrow change in the existing setup path. Do not reorganize a working application into a new layout just because factories or blueprints are available.

## Complete Setup Before Serving Requests

Flask's setup phase establishes configuration, routes, blueprints, error handlers, and extension registrations. Complete that setup before the first request so every worker sees a consistent application.

- Use an application factory when the project needs isolated configurations, multiple app instances, test configuration, or an existing factory convention.
- If the project has a single app object and no need for a factory, do not add another indirection without a concrete benefit.
- Initialize an extension with the app instance or the project's existing factory pattern. Treat each extension as optional and check its own version and lifecycle instructions.
- Register blueprints once during setup. Use clear blueprint names and URL prefixes where they make route ownership clearer.
- Do not register routes or mutate the app and blueprint objects from inside request handlers.

```python
from flask import Blueprint, Flask

site = Blueprint("site", __name__)


@site.route("/health", methods=["GET"])
def health():
    return {"status": "ok"}


def create_app(config=None):
    app = Flask(__name__)
    if config is not None:
        app.config.update(config)
    app.register_blueprint(site)
    return app
```

This is a small built-in Flask pattern. Keep configuration sources and registration helpers aligned with the consuming project.

## Route and Endpoint Contracts

- Keep URL rules and endpoint names stable when templates, redirects, tests, or integrations refer to them. Use `url_for` with the endpoint rather than duplicating a path string.
- Remember that a blueprint name prefixes endpoint names. Renaming it can change links even if the public URL is unchanged.
- Select HTTP methods deliberately. Read-only routes should not mutate state. State-changing routes should use the project's expected methods and protection checks.
- Keep route functions thin when the project already separates parsing, domain behavior, and persistence. Do not create service layers solely because Flask permits them.
- Keep route variables constrained by the route converter where it is suitable. Validate application-level rules after parsing.
- Return response forms supported by the project's Flask version. If status, headers, cookies, streaming, or cache controls matter, construct and test an explicit response.

## Error Handler Ownership

- Register app-level handlers for errors shared across the application and blueprint-level handlers only when a component owns a distinct response contract.
- Preserve an `HTTPException`'s status and relevant headers when converting it to JSON or another format.
- Do not turn every exception into a successful response or expose tracebacks, filesystem paths, credentials, or internal identifiers to clients.
- Test not-found, validation, authorization, and unexpected-error behavior separately where those contracts exist.

## Change Checklist

- Confirm setup is complete before serving requests.
- Check endpoint references before renaming routes or blueprints.
- Keep registration consistent across development, tests, CLI commands, and production WSGI imports.
- Verify the route with the existing test client and inspect its response status and content type.
