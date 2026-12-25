# Testing Flask Applications

Use this rule when adding or changing tests for a Flask application. Match the project's test framework and fixtures. Flask's test utilities work without a live server, but they do not prove browser, deployment, proxy, or provider behavior. See sources 5, 8, 9, and 15 in `sources.md`.

## App and Client Fixtures

- If the application has a factory, create a fresh app with test configuration for each test or fixture scope required by the project.
- Start from the existing test config and override only the values needed for a case. Avoid reading developer or production secrets during tests.
- Use `app.test_client()` for request dispatch, routing, hooks, handlers, cookies, and responses. It does not start a WSGI server.
- Use `app.test_cli_runner()` for registered Flask CLI commands when testing their application behavior.
- Keep fixture setup and teardown paired. Close temporary resources and restore state even when an assertion fails.

```python
import pytest

from application_factory import create_app


@pytest.fixture()
def client():
    app = create_app({"TESTING": True})
    return app.test_client()


def test_health_endpoint_returns_json(client):
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json == {"status": "ok"}
```

The import path and app fixture should match the consumer project's actual test package.

## Choose the Right Boundary

- Use a client request when behavior depends on dispatch, `before_request`, error handlers, response hooks, sessions, or teardown.
- Use `test_request_context()` for a helper that only needs request proxies. A manually pushed request context does not run the full dispatch path or `before_request` callbacks.
- Use `app.app_context()` for app-context-only code such as a CLI helper. Do not mistake it for a request context.
- Test endpoint names and generated URLs if callers depend on them.
- Test status, content type, response schema, cookie attributes, redirect targets, and error headers when they are part of the contract.

## Security and External Services

- Test identity and authorization separately from payload validation. Include both allowed and denied access for protected resources.
- Test CSRF behavior through the application's configured mechanism. Do not disable protection for an entire test suite as a shortcut.
- Replace external services with the project's deterministic fake or local fixture. When a real disposable database is required, isolate its schema and clean it up.
- Avoid depending on shared staging data, public network services, developer credentials, production queues, or real payment systems in ordinary tests.
- Ensure tests do not print secrets or retain uploaded data outside temporary storage.

## Change Checklist

- Verify the test fixture uses isolated config and does not inherit production secrets.
- Exercise behavior at the same boundary where it runs.
- Keep network, clock, filesystem, and database dependencies deterministic or explicitly disposable.
- State whether a passing test is source-level, browser-level, deployment-level, or live-service evidence.
