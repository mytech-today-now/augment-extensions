# coding-standards/flask Specification

## Purpose

Defines independent, project-agnostic Flask framework guidance for agents changing existing Flask applications. It complements language-level Python and Django guidance while leaving each consuming project's versions, extensions, architecture, and deployment choices authoritative.

## Requirements

### Requirement: Flask guidance has an independent canonical identity

The module SHALL use the canonical ID `coding-standards/flask`, the `coding-standards` type and category, Python language metadata, and Flask framework metadata. It SHALL be usable without linking the Python or Django module and SHALL keep general Python and Django guidance outside its scope.

#### Scenario: Discover and identify Flask guidance
- **WHEN** Augx discovers the module under the canonical coding-standards directory
- **THEN** it SHALL expose `coding-standards/flask` with synchronized identity, version, tags, inventories, documentation, and character counts
- **AND** Flask-specific search terms SHALL find the module without changing Python or Django metadata

#### Scenario: Use Flask guidance independently
- **GIVEN** a project links only `coding-standards/flask`
- **WHEN** an agent changes Flask application code
- **THEN** the module SHALL provide usable Flask-specific guidance
- **AND** general Python language conventions and Django behavior SHALL remain outside its scope

### Requirement: Flask recommendations follow the consuming project's baseline

The guidance SHALL make version-sensitive behavior conditional on the consuming project's Flask, Werkzeug, Jinja, Python, installed extensions, and deployment model. Dated official sources SHALL identify the documentation snapshot, and examples SHALL not define a universal support matrix.

#### Scenario: Apply a release-sensitive recommendation
- **GIVEN** a recommendation depends on a framework or dependency release
- **WHEN** an agent applies the recommendation to a project
- **THEN** the agent SHALL check the project's declared versions and matching official documentation
- **AND** a dated release context in the module SHALL be presented as a reference snapshot, not a consumer support promise

### Requirement: Flask guidance covers application and request behavior

The module SHALL cover application setup, factories, extension initialization, blueprints, routes, endpoint names, contexts, request validation, responses, templates, and error handling using Flask behavior and project context.

#### Scenario: Change an application or request path
- **GIVEN** an agent changes a Flask route, request handler, template, or application setup
- **WHEN** it applies the module
- **THEN** it SHALL preserve the project's registration and lifecycle conventions and address the relevant input, response, error, and output-escaping boundaries

### Requirement: Flask security guidance distinguishes built-in and optional protections

The module SHALL distinguish Flask features from optional extension or infrastructure protections for sessions, authentication, authorization, CSRF, trusted hosts, proxies, CORS, uploads, and resource limits. It SHALL state that input validation does not provide authorization.

#### Scenario: Select a protection for an application boundary
- **GIVEN** a change handles identity, browser state, proxy headers, cross-origin requests, uploads, or untrusted input
- **WHEN** an agent applies the guidance
- **THEN** it SHALL identify which layer provides each protection and configure only protections supported by the project's versions and architecture
- **AND** it SHALL not treat validation as permission to access a resource

### Requirement: Optional integrations and examples stay explicit

Persistence, transactions, migrations, caching, background jobs, and async integrations SHALL remain conditional on packages already selected by the consuming project. Static examples SHALL use synthetic local data, declare prerequisites, and SHALL NOT execute when browsed through Augx.

#### Scenario: Review an optional integration example
- **GIVEN** a project does not declare a database, queue, cache, or Flask extension
- **WHEN** an agent reads the module examples
- **THEN** the examples SHALL not imply that integration is installed or required
- **AND** browsing or linking examples SHALL display source text without running it

### Requirement: Flask testing and deployment advice remains environment-aware

The guidance SHALL explain Flask test-client and context testing boundaries, isolated configuration, external-service isolation, WSGI deployment, debug settings, worker and proxy assumptions, logging, and operational checks without prescribing a server or hosting platform.

#### Scenario: Test or deploy a Flask change
- **GIVEN** an agent changes a Flask test or deployment path
- **WHEN** it applies the guidance
- **THEN** it SHALL use test behavior appropriate to the application's factory and installed extensions
- **AND** it SHALL keep production serving separate from Flask's development server and follow the selected deployment's documented worker and proxy configuration
