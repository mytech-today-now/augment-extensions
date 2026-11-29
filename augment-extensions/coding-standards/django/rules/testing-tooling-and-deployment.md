# Testing, Tooling, and Deployment

Use the project's real settings, database, supported dependency range, CI commands, and deployment process to decide what to verify. Django guidance does not require a particular test runner or toolchain.

## Test behavior at the right layer

- Use `django.test.TestCase` for isolated database behavior with transactional setup and teardown. Use `SimpleTestCase` when a test must not access the database, and `TransactionTestCase` when real transaction behavior is the subject.
- Use Django's test client for requests, redirects, templates, middleware, authentication, and CSRF behavior. Add tests for authorization boundaries, including access to another user's or tenant's object.
- Test form validation, database constraints, migration behavior, and query shape where they protect important behavior. Prefer observable outcomes over asserting private implementation details.
- Keep fixtures and test data aligned with the project's current models. Tests that use a particular database feature must also run against the project's supported backend matrix.
- `pytest-django` is optional. Use its database markers and fixtures only if it is already installed and selected by the project. Django's own test runner is sufficient for the examples in this module.
- Django REST Framework is optional. Its API client, serializer, and permission rules apply only when the project includes and configures it.

Run the app tests through the project's Django test runner:

```bash
python manage.py test library
```

## Maintain dependencies and version support

- Keep Django and Python constraints in the project's dependency and lock files. Check that any new package supports the full declared version range and database backends.
- Before a Django upgrade, read the release notes for every intervening release, review deprecations, run tests with warnings where feasible, and check package compatibility.
- Do not infer runtime compatibility from successful import or from another project's Django version. Verify CI and the production dependency resolution.
- Keep a dependency only when it solves a current project need. Do not add a package solely to match an example or style preference.

## Use tools the project already selected

- Run the configured formatter, linter, type checker, security scanner, and test commands. Black, Ruff, mypy, django-stubs, Bandit, and similar tools are optional choices, not Django requirements.
- Keep tool configuration and CI behavior aligned. If a check is not installed or does not support the project version, state that limitation instead of claiming coverage.
- Add type annotations where they improve the codebase and match its configured checker. Django's dynamic model and settings APIs may need project-approved typing support.

## Check the deployment contract

- Run `python manage.py check` with the project's local settings and `python manage.py check --deploy` with production settings before release.
- Review unapplied migrations, static collection, media storage, proxy and host settings, database connectivity, cache and queue readiness, and the production WSGI or ASGI entry point.
- Confirm that old and new application versions can safely overlap during migration when deployments are rolling or multi-process.
- Keep debug pages disabled in production. Route errors to the project's observability platform without recording credentials, session values, or sensitive request bodies.
- Use structured application logs and metrics that help operators locate failures. Add health checks that distinguish process liveness from required dependency readiness when the platform uses them.

## References

- [Testing overview](https://docs.djangoproject.com/en/6.1/topics/testing/overview/) and [testing tools](https://docs.djangoproject.com/en/6.1/topics/testing/tools/)
- [System checks](https://docs.djangoproject.com/en/6.1/topics/checks/) and [deployment checklist](https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/)
- [Release notes](https://docs.djangoproject.com/en/6.1/releases/)
