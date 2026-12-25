# Flask Coding Standards

Project-agnostic Flask framework guidance for agents working in existing applications. It covers application setup, contexts, HTTP behavior, security boundaries, tests, and WSGI operations without prescribing a new application layout or dependency stack.

## Overview

Use this module for Flask-specific decisions. It can be linked on its own. It assumes the consuming project already chose its Python and Flask versions, package set, application structure, and deployment model.

The separate `coding-standards/python` module owns general Python conventions, typing, and language-level tooling. The `coding-standards/django` module owns Django behavior. This module does not replace either one and does not repeat generic Python guidance.

## Version and Integration Boundaries

Official Flask documentation and release notes were checked on 2026-12-24. The stable documentation line was 3.1.x and upstream listed 3.1.3 as the latest release at that check. This is a dated reference point only. It does not set a required Flask or Python version. Confirm version-sensitive behavior against the consuming project's lock files and matching Werkzeug, Jinja, and extension documentation.

Database adapters, migrations, form and CSRF packages, authentication extensions, caches, queues, CORS handling, and telemetry systems are optional integrations. Rules mention their boundaries but do not require installing them. Follow the stack already selected by the project.

## Installation or Setup

Link the static guidance into a consumer project with the Augx CLI:

```sh
augx link coding-standards/flask
augx list --linked
```

Search and inspect the module without linking it:

```sh
augx search flask
augx show coding-standards/flask
augx show coding-standards/flask README.md
augx show coding-standards/flask sources.md
```

`augx link` installs no Flask package and does not run module examples. Use the linked rules as project guidance and verify recommendations against the application's checked-in configuration.

## Usage

Before changing an application, inspect its app entry point or factory, registered blueprints, configuration sources, dependency lock, test fixtures, and WSGI deployment settings. Apply only the rules relevant to the requested change. Preserve local conventions unless they create a verified problem.

When a rule depends on a release or extension, verify that detail against the exact installed version. When a route handles user data, distinguish parsing and validation from authentication and authorization. When changing a deployment boundary, verify the proxy and worker topology with the deployment owner or current configuration.

## Contents

### Rules

- **01-project-setup-and-routing.md**: Setup order, app factories, extension initialization, blueprints, routes, endpoint names, and methods.
- **02-configuration-contexts-and-lifecycle.md**: Environment configuration, secrets, debug mode, contexts, proxies, teardown, and request-local state.
- **03-requests-responses-and-errors.md**: Input validation, JSON, response contracts, status codes, and safe error handling.
- **04-templates-and-static-assets.md**: Jinja autoescaping, safe markup, context data, and static files.
- **05-security-boundaries.md**: Sessions, authentication and authorization, CSRF, hosts, proxies, CORS, uploads, and resource limits.
- **06-optional-integrations-and-async.md**: Optional persistence, transactions, migrations, caches, background work, and Flask async behavior.
- **07-testing.md**: Test clients, factories, context tests, isolation, and external services.
- **08-deployment-and-operations.md**: WSGI deployment, debug settings, workers, proxies, logs, and operational checks.

### Examples

- **application_factory.py**: A small factory and blueprint with a synthetic JSON resource and an HTML preview route.
- **templates/item_preview.html**: A Jinja HTML template that leaves untrusted text under autoescaping.
- **test_application_factory.py**: Flask test-client checks for JSON, 404, and escaped output.
- **examples/README.md**: Destination, prerequisites, and optional local execution instructions.

### Sources

- **sources.md**: Dated official Flask, Pallets, Werkzeug, and Jinja references used for release-sensitive guidance.

## Version Policy

The module starts at version `1.0.0`. Apply semantic versioning to later module-only updates. Adding rules or examples is a minor change; clarifications and corrections are patch changes; incompatible changes to the module contract or file organization are major changes. Keep `VERSION`, both metadata files, and maintained catalogs synchronized.

## Character Count

Character Count: ~45,997 characters. The recursive count is maintained in this README and both metadata files using Augx's canonical module counter.

## Verification Limits

Module discovery, metadata, source links, and GUI asset paths can be checked by Augx without installing Flask. The GUI reads rules and examples as text. The example tests require a compatible Flask environment and pytest already installed by the consuming project; they are not run by linking or browsing. This module does not verify a project's authentication, CSRF integration, deployment, proxy chain, database, or production behavior.
