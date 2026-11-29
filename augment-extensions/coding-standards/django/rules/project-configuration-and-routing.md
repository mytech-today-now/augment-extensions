# Project Configuration and Routing

Inspect the consuming project before changing its settings or app boundaries. Django supports multiple valid layouts and deployment models; retain the structure that makes this project understandable unless the requested change requires a migration.

## Identify the project contract

- Read the dependency and lock files to find the supported Django and Python versions. Check CI and deployment configuration for the actual compatibility range.
- Inspect `INSTALLED_APPS`, middleware, template engines, database settings, root URL configuration, `ROOT_URLCONF`, `WSGI_APPLICATION`, and `ASGI_APPLICATION` where present.
- Locate environment configuration and secret handling. Distinguish local development settings from production settings without assuming a particular settings package or configuration library.
- Check installed apps, authentication setup, static and media storage, test configuration, database routers, and deployment entry points before adding a dependency or changing behavior across the project.

## Keep project and app responsibilities clear

- Keep project configuration focused on cross-app settings and root URL composition. Keep reusable domain behavior close to the app that owns the related models and request behavior.
- Choose app boundaries from the domain and the codebase's existing practices. Avoid creating an app for every model or forcing a universal `services/`, repository, or API directory.
- Reuse the project's existing settings module and URL namespaces. Prefer `reverse()` or `{% url %}` to duplicated path strings so route changes remain local.
- Use an explicit app namespace when repeated route names need disambiguation. Make URL converters and view signatures agree, and test representative valid and invalid routes.

## Configure each environment deliberately

- Keep secrets such as `SECRET_KEY`, database passwords, signing keys, and external service credentials out of source control. Read them from the project's established secret provider and fail clearly when required production values are absent.
- Treat `DEBUG`, `ALLOWED_HOSTS`, database connections, email, cache, cookie security, trusted origins, and static or media storage as environment-specific settings. Avoid unsafe production fallbacks hidden behind defaults.
- Do not copy a settings value from another project or assume a `.env` package exists. Add configuration handling only through the dependency and deployment conventions already selected by the project.
- When settings are split by environment, keep shared defaults intentional and verify which module each process loads. A setting in an unused file does not protect production.

## Choose a request interface that matches the deployment

- Inspect the production server, middleware, and installed integrations before choosing WSGI or ASGI. The project may expose either interface, and some deployments need both for separate processes.
- Use ASGI when the project has a real need for asynchronous request handling or an ASGI integration. Confirm that middleware and called libraries support the execution mode. Async does not make blocking work non-blocking.
- Use the interface supported by the existing deployment when the application is synchronous. Do not rewrite views or switch servers just because Django provides an ASGI entry point.
- `runserver` is for development. Follow the project's production WSGI or ASGI server, proxy, worker, and process configuration.

For example, compose an app's named routes from the root URL configuration and keep the app's route definitions with that app:

```python
from django.urls import include, path

urlpatterns = [
    path("library/", include("library.urls")),
]
```

## Separate static files from user uploads

- Treat app static assets, collected static files, and user-uploaded media as different trust and deployment concerns.
- Check the configured static storage and deployment process before changing `STATIC_URL`, `STATIC_ROOT`, or `collectstatic` behavior.
- Store uploads through the configured storage backend. Do not put files supplied by users in a location where a web server may execute them as code.
- Serve private media through an authorization-aware path when the project requires access control. A hard-to-guess URL is not authorization.

## References

- [Django settings](https://docs.djangoproject.com/en/6.1/topics/settings/)
- [URL dispatcher](https://docs.djangoproject.com/en/6.1/topics/http/urls/)
- [Deployment checklist](https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/)
- [Static files](https://docs.djangoproject.com/en/6.1/howto/static-files/)
