# Django Coding Standards Specification

## Overview

This specification defines the independent Django framework module at `augment-extensions/coding-standards/django/`. It complements the Python language module and does not require that module to be linked.

## Requirements

### Requirement: Canonical and self-contained module

The Django module SHALL use the canonical ID `coding-standards/django`, the `coding-standards` type and category, and the existing module manifest and metadata conventions.

#### Scenario: Discover the Django module

- GIVEN the module exists in the canonical coding-standards directory
- WHEN Augx discovers module manifests
- THEN the module SHALL be available under `coding-standards/django`
- AND its manifest, metadata, file lists, documentation, and maintained character counts SHALL agree
- AND its tags SHALL support search by Django and Python web framework topics

#### Scenario: Use Django guidance without Python guidance

- GIVEN a project links only `coding-standards/django`
- WHEN an agent inspects or changes Django framework code
- THEN the module SHALL provide sufficient framework guidance on its own
- AND it SHALL leave general Python language conventions to the separate Python module

### Requirement: Guidance that accounts for versions and project context

The module SHALL instruct agents to inspect the project's Django and Python versions, database backend, deployment model, installed packages, and existing conventions before making framework decisions.

#### Scenario: Choose Django behavior for a project

- GIVEN a recommendation depends on a Django release, database, deployment interface, or optional integration
- WHEN an agent applies the guidance
- THEN the agent SHALL verify it against that project's configuration and matching documentation
- AND the guidance SHALL NOT prescribe a universal layout, database, platform, package, or architecture layer

### Requirement: Safe Django feature guidance and examples

The module SHALL cover project configuration, models and migrations, ORM use, requests and templates, security, async boundaries, caching, background work, localization, tests, tooling, and deployment.

#### Scenario: Change a request or persistence path

- GIVEN an agent changes Django views, forms, templates, models, or migrations
- WHEN it applies the rules and examples
- THEN it SHALL consider input validation, authorization, CSRF, output escaping, data constraints, transaction semantics, and query behavior where relevant
- AND examples SHALL state their required project context and SHALL NOT depend on undeclared third-party packages

### Requirement: Canonical catalog and GUI integration

The module SHALL be discoverable and browsable through the existing manifest-driven CLI and GUI without a Django-specific registry or content execution path.

#### Scenario: Search, inspect, link, and browse the module

- GIVEN the module is discovered by the canonical module system
- WHEN a user searches, inspects, links, unlinks, or browses it through Augx
- THEN the existing CLI and GUI flows SHALL expose its metadata and static README, rules, and examples
- AND module lifecycle operations SHALL preserve unrelated project configuration
