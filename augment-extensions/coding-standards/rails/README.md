# Ruby on Rails Coding Standards

Project-agnostic Rails guidance for existing applications, covering requests, persistence, rendering, security, testing, optional components, and operations.

## Overview

Use this module for Rails application behavior. It complements `coding-standards/ruby`, which covers Ruby language and library work and explicitly excludes Rails guidance. Use the Ruby module for language-level questions and this module for Rails behavior.

The consuming project's Rails and Ruby pins, lockfile, CI matrix, architecture, dependencies, and deployment policy remain authoritative. This module prescribes no Rails release, database, server, topology, gem, or architecture.

## Compatibility and sources

Official Rails documentation was checked on 2026-12-25. Upstream listed Rails 8.1.4.1 as the latest release. This dated context is not a compatibility promise. Check release-sensitive APIs against the consumer's installed versions.

Examples use Rails 8.1 documented APIs and Ruby 3.4-compatible syntax. They do not require a project upgrade. See the dated official links in [sources.md](sources.md).

## Installation

Link static guidance with the Augx CLI:

```sh
augx link coding-standards/rails
```

Linking adds static guidance only. It does not install Rails, Ruby, gems, a database, or services, and it does not execute examples.

## Usage

Search and inspect the module:

From a project with Augx available:

```sh
augx search rails
augx show coding-standards/rails
augx show coding-standards/rails README.md
augx show coding-standards/rails sources.md
augx list --linked
```

Use `augx gui` to search Rails aliases, browse declared files as text, and manage the project link.

## Contents

### Rules

| File | Use it for |
|---|---|
| [01-baselines-structure-and-upgrades.md](rules/01-baselines-structure-and-upgrades.md) | Version pins, application layout, environments, configuration, conventions, and upgrades |
| [02-routing-controllers-and-requests.md](rules/02-routing-controllers-and-requests.md) | Routes, request lifecycle, parameters, authorization boundaries, responses, and errors |
| [03-active-record-and-data-integrity.md](rules/03-active-record-and-data-integrity.md) | Models, associations, validations, constraints, transactions, migrations, and query safety |
| [04-views-assets-and-safe-rendering.md](rules/04-views-assets-and-safe-rendering.md) | Templates, layouts, partials, safe HTML, forms, and assets |
| [05-security-and-trust-boundaries.md](rules/05-security-and-trust-boundaries.md) | Sessions, cookies, CSRF, secrets, uploads, redirects, and authorization integration |
| [06-testing-and-test-isolation.md](rules/06-testing-and-test-isolation.md) | Existing test frameworks, request behavior, fixtures, isolation, and external services |
| [07-optional-rails-components.md](rules/07-optional-rails-components.md) | Jobs, mailers, caching, storage, Action Cable, APIs, and optional adapters |
| [08-performance-operations-and-maintenance.md](rules/08-performance-operations-and-maintenance.md) | Query performance, logging, production configuration, observability, and maintenance |

### Examples

The [example guide](examples/README.md) explains the example context and boundaries. Static snippets show a public read-only Articles resource, its route, model, migration, controller, views, fixture data, and request tests. They use synthetic data and are not a complete Rails application.

## Optional components and tooling

Adapters, authentication systems, workers, storage, serializers, and observability tools depend on the application. The rules identify these as optional. Browsing examples needs no gem or service.

## Version policy

This module starts at `1.0.0`. Keep `VERSION`, both manifests, file inventories, README count, and catalogs synchronized. The recursive count includes every module file.

## Verification limits

Augx can validate manifests, inventories, documentation, links, and counts without Rails. CLI and GUI browsing displays examples as text and does not verify a consumer runtime, database, authorization policy, or deployment.

## Character Count

The verified recursive character count is 49,931 characters. It includes both metadata files, this README, the rules, sources, changelog, version file, and every example.

## Version

1.0.0. See [CHANGELOG.md](CHANGELOG.md) for module history.
