# Flask Documentation Sources

Sources were checked on 2026-12-24. Flask's stable documentation was on the 3.1.x line. The Pallets change log records Flask 3.1.3 on 2026-02-18, and the upstream release page marked 3.1.3 as the latest release at the time checked. These are dated references, not support requirements. A consuming application's dependency lock and matching documentation remain authoritative.

## Flask and Pallets

1. [Flask releases](https://github.com/pallets/flask/releases) - Current upstream release listing. The 3.1.3 entry describes the security fix and release context.
2. [Flask changes](https://flask.palletsprojects.com/en/stable/changes/) - Versioned change log, including the 3.1.0 configuration and compatibility changes and the 3.1.3 release note.
3. [Installation](https://flask.palletsprojects.com/en/stable/installation/) - Flask installation context and optional development dependencies.
4. [Application lifecycle](https://flask.palletsprojects.com/en/stable/lifecycle/) - Setup order, request dispatch, and lifecycle behavior.
5. [Application factories](https://flask.palletsprojects.com/en/stable/patterns/appfactories/) - Factory pattern and test configuration.
6. [Blueprints](https://flask.palletsprojects.com/en/stable/blueprints/) - Blueprint registration and endpoint behavior.
7. [Configuration](https://flask.palletsprojects.com/en/stable/config/) - Configuration values, secrets, trusted hosts, and version notes.
8. [Application context](https://flask.palletsprojects.com/en/stable/appcontext/) - `current_app`, `g`, and application-context lifetime.
9. [Request context](https://flask.palletsprojects.com/en/stable/reqcontext/) - Request proxies, context lifetime, teardown, and context testing.
10. [Quickstart](https://flask.palletsprojects.com/en/stable/quickstart/) - Routing, responses, sessions, cookies, and file-serving basics.
11. [Application errors](https://flask.palletsprojects.com/en/stable/errorhandling/) - Error handlers and logging boundaries.
12. [Templates](https://flask.palletsprojects.com/en/stable/templating/) - Flask template context and Jinja integration.
13. [Web security](https://flask.palletsprojects.com/en/stable/web-security/) - XSS, CSRF considerations, cookies, host validation, and resource limits.
14. [File uploads](https://flask.palletsprojects.com/en/stable/patterns/fileuploads/) - Upload parsing, filename handling, and size limits.
15. [Testing](https://flask.palletsprojects.com/en/stable/testing/) - Test client, app fixtures, CLI runner, and context tests.
16. [Async and await](https://flask.palletsprojects.com/en/stable/async-await/) - Async extra, WSGI request behavior, and background-task caveats.
17. [Deploying to production](https://flask.palletsprojects.com/en/stable/deploying/) - Production server and hosting-platform guidance.
18. [Proxy fix deployment guidance](https://flask.palletsprojects.com/en/stable/deploying/proxy_fix/) - When to trust forwarded headers and configure proxy counts.
19. [Flask logging](https://flask.palletsprojects.com/en/stable/logging/) - `app.logger` and application logging setup.
20. [Flask API reference](https://flask.palletsprojects.com/en/stable/api/) - Public application, request, response, and JSON APIs.

## Related Pallets References

21. [Werkzeug ProxyFix](https://werkzeug.palletsprojects.com/en/stable/middleware/proxy_fix/) - Trusted proxy count and forwarded header behavior.
22. [Jinja template designer documentation](https://jinja.palletsprojects.com/en/stable/templates/) - Autoescaping and safe markup behavior.

## Using These Sources

Stable documentation URLs can advance when a release line changes. For exact behavior, use the documentation version that matches the project's locked Flask, Werkzeug, Jinja, and extension packages. Check extension documentation separately when a rule depends on an optional package.
