## ADDED Requirements

### Requirement: Canonical and self-contained module

The Django module SHALL use the canonical ID `coding-standards/django`, the `coding-standards` type and category, and the existing module manifest and metadata conventions. It SHALL complement the Python language module without requiring it.

#### Scenario: Discover the module and inspect its metadata

- GIVEN the Django module exists in the canonical coding-standards directory
- WHEN Augx discovers or validates module manifests
- THEN the module SHALL be available under `coding-standards/django`
- AND its identity, tags, file lists, docs, and character counts SHALL be synchronized

### Requirement: Version-aware Django framework guidance

The module SHALL direct agents to inspect the project's Django and Python versions, database backend, deployment model, installed packages, and conventions before making framework decisions.

#### Scenario: Apply framework behavior to a project

- GIVEN guidance depends on a Django release, database, deployment interface, or optional integration
- WHEN an agent changes the project
- THEN the agent SHALL verify that behavior against the project's configuration and versioned documentation
- AND the module SHALL NOT require an unselected tool, package, database, layout, deployment platform, or architecture layer

### Requirement: Safe framework rules and examples

The module SHALL cover Django configuration, data modeling, migrations, ORM safety and performance, requests, forms, templates, security, async boundaries, caching, background work, localization, testing, tooling, and deployment.

#### Scenario: Change a Django request or data path

- GIVEN an agent changes a view, form, template, model, or migration
- WHEN it follows the module guidance
- THEN it SHALL consider validation, authorization, CSRF, output escaping, database constraints, transaction behavior, and query shape where relevant
- AND examples SHALL identify their context and avoid undeclared external package dependencies

### Requirement: Existing CLI and GUI discovery

The module SHALL use existing canonical manifest discovery and GUI static asset browsing without a hard-coded registration or content execution path.

#### Scenario: Search, inspect, link, unlink, and browse

- GIVEN the canonical module is available
- WHEN the user uses Augx CLI or GUI flows
- THEN search and show SHALL expose its metadata and files
- AND GUI selection and browsing SHALL support its README, rules, and examples
- AND linking or unlinking SHALL preserve unrelated project configuration
