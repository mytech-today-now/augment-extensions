# Django Coding Standards

Django framework guidance for safe, consistent changes across existing Python web projects. This module covers framework behavior and project decisions. It does not replace general Python guidance, and it can be linked without `coding-standards/python`.

## Overview

Use this module when inspecting or changing a Django project. Start by identifying its Django and Python versions, database backend, settings, deployment model, installed packages, tests, and established patterns. Keep recommendations within those constraints. Prefer the smallest Django-native solution that fits the codebase.

The rules cover project and app boundaries, settings and URL routing, models and migrations, ORM access, request handling, forms and templates, admin, security, async boundaries, caching, tasks, localization, testing, and deployment. They call out where behavior depends on a Django version, database, or optional package.

## Scope and boundaries

- This guidance focuses on Django. Naming, type annotations, Python exceptions, general testing style, and other language conventions belong to the separate Python module.
- No project layout, database, deployment platform, external package, architecture layer, or asynchronous design is assumed.
- Django REST Framework, pytest-django, external task queues, and other integrations are optional. Use them only when they are installed and selected by the project.
- The examples use Django's ORM, forms, authentication hooks, URL routing, templates, and test client. They are teaching fragments that require the context described below.

## Installation

Link this module to an initialized Augx project:

```bash
augx link coding-standards/django
```

Inspect it without linking:

```bash
augx show coding-standards/django
augx show coding-standards/django README.md
```

## Usage

1. Read the project dependency and lock files, Django settings, URL configuration, database configuration, deployment files, and tests before proposing framework changes.
2. Check the installed Django release notes and versioned documentation for any API or setting touched by the change. Keep code compatible with the project's declared Python and Django range.
3. Load the rule files that match the work. For a request path, consider routing, authorization, form validation, CSRF, and output rendering together.
4. Review migrations, query behavior, deployment checks, and tests with the project's configured database and tools.

## Contents

- [Project configuration and routing](rules/project-configuration-and-routing.md): app boundaries, environment-specific settings, URL routing, static files, and WSGI or ASGI selection.
- [Models, migrations, and ORM](rules/models-migrations-and-orm.md): fields, relationships, validation, constraints, schema and data migrations, transaction boundaries, safe queries, and N+1 investigation.
- [Views, forms, templates, and admin](rules/views-forms-templates-and-admin.md): request methods, form binding, template escaping, static and uploaded files, and admin permissions.
- [Security, authentication, and uploads](rules/security-authentication-and-uploads.md): trust boundaries, authentication versus authorization, CSRF, sessions, secure settings, output, and files supplied by users.
- [Async, caching, tasks, and locales](rules/async-cache-tasks-and-locales.md): sync and async boundaries, cache correctness, background work, translations, and time zones.
- [Testing, tooling, and deployment](rules/testing-tooling-and-deployment.md): Django tests, optional integrations, dependency maintenance, checks, observability, and release practices.
- [Library examples](examples/library_models.py), [migration](examples/library_migration_0001.py), [form](examples/library_forms.py), [views](examples/library_views.py), [URLs](examples/library_urls.py), [template](examples/library_book_list.html), [query patterns](examples/library_queries.py), and [tests](examples/library_tests.py): a small library app with access scoped to its owner, shown as copyable fragments.

## Example context and validation

The snippets target a project that has Django installed, the `django.contrib.auth` and `django.contrib.contenttypes` apps configured, authentication and session middleware enabled, and an app named `library` installed. Each code example starts with its destination path. Add `library.urls` to the project's root URL patterns. The template expects the project's `base.html` to define a `content` block; change the base template name or block if needed. The model example refers to `settings.AUTH_USER_MODEL`; the test example assumes that the configured user manager provides `create_user`. Adapt that fixture if the project uses a different user model or manager.

Place the example contents at the paths documented in the files, then run these commands from the project root with the project's existing environment:

```bash
python -m django --version
python manage.py makemigrations library
python manage.py migrate
python manage.py test library
```

No external package is required by the examples. They do not ship a complete project settings file or install Django. The migration is illustrative; generate and review migrations with the exact Django version and database backend used by the project.

Optional project checks include `python manage.py check`, `python manage.py makemigrations --check --dry-run`, and `python manage.py check --deploy` with the production settings and environment. Run the project's configured formatter, linter, type checker, and test commands rather than adding tools for this module.

## Version policy

The module version tracks changes to this guidance, not a promise that every Django release is supported by a consuming project. The project dependency files and supported CI matrix are authoritative. This edition's official documentation references point to Django 6.1, the current documentation version reviewed on 2026-11-29. That does not set a Django or Python minimum for projects using the module. Consult versioned docs and the release notes from the project's installed version through the intended upgrade version. Check external package compatibility separately.

## Official Django references

These versioned references informed the guidance. Use the matching docs version for a project instead of assuming 6.1 APIs or behavior apply to an older release.

- [Django 6.1 release notes](https://docs.djangoproject.com/en/6.1/releases/6.1/) and [settings](https://docs.djangoproject.com/en/6.1/topics/settings/)
- [Models](https://docs.djangoproject.com/en/6.1/topics/db/models/), [constraints](https://docs.djangoproject.com/en/6.1/ref/models/constraints/), [migrations](https://docs.djangoproject.com/en/6.1/topics/migrations/), [transactions](https://docs.djangoproject.com/en/6.1/topics/db/transactions/), and [database optimization](https://docs.djangoproject.com/en/6.1/topics/db/optimization/)
- [Forms](https://docs.djangoproject.com/en/6.1/topics/forms/), [templates](https://docs.djangoproject.com/en/6.1/topics/templates/), [CSRF protection](https://docs.djangoproject.com/en/6.1/howto/csrf/), and [file uploads](https://docs.djangoproject.com/en/6.1/topics/http/file-uploads/)
- [Authentication](https://docs.djangoproject.com/en/6.1/topics/auth/default/) and [security](https://docs.djangoproject.com/en/6.1/topics/security/)
- [Async support](https://docs.djangoproject.com/en/6.1/topics/async/), [tasks](https://docs.djangoproject.com/en/6.1/topics/tasks/), [cache framework](https://docs.djangoproject.com/en/6.1/topics/cache/), [internationalization](https://docs.djangoproject.com/en/6.1/topics/i18n/), and [time zones](https://docs.djangoproject.com/en/6.1/topics/i18n/timezones/)
- [Testing](https://docs.djangoproject.com/en/6.1/topics/testing/overview/), [static files](https://docs.djangoproject.com/en/6.1/howto/static-files/), and the [deployment checklist](https://docs.djangoproject.com/en/6.1/howto/deployment/checklist/)

## Character Count

The verified character count is 46,660. It covers every visible file in this module directory, including manifests, README, changelog, rules, and examples. Hidden files are excluded, matching the repository character-count utility. The same count is recorded in `module.json` and `metadata.json`.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
