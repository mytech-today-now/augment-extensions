# coding-standards/nestjs Specification

## Purpose

Give NestJS teams actionable framework guidance that fits the versions, adapters, deployment model, and test tools already selected by their project.

## Requirements

### Requirement: NestJS guidance follows the consuming project's supported baseline

The module SHALL direct consumers to verify their configured TypeScript, Node.js, NestJS, package manager, HTTP adapter, and deployment constraints before applying version-sensitive guidance.

#### Scenario: Consumer uses a different supported NestJS baseline
- **WHEN** a consumer applies the module to a NestJS project
- **THEN** the guidance leaves that project's declared toolchain authoritative and labels APIs that depend on a particular version

### Requirement: NestJS guidance assigns responsibilities to framework boundaries

The module SHALL explain feature-module ownership, dependency injection, controller and provider boundaries, request validation, authorization, transformation, exception handling, and response serialization using NestJS responsibilities.

#### Scenario: Consumer validates a request
- **WHEN** a consumer accepts data through a NestJS route
- **THEN** the guidance identifies the validation boundary, the resulting request contract, and the distinction between request validation and business rules

#### Scenario: Consumer selects a request lifecycle component
- **WHEN** a consumer adds middleware, a guard, an interceptor, a pipe, or an exception filter
- **THEN** the guidance assigns it work that matches its place and responsibility in Nest's request lifecycle

### Requirement: NestJS operational guidance remains adapter and ecosystem aware

The module SHALL distinguish Nest core behavior from optional integrations and adapter-specific behavior for authentication, uploads, configuration, persistence, asynchronous work, shutdown, health, observability, and testing.

#### Scenario: Consumer chooses an HTTP adapter or integration
- **WHEN** an example or recommendation depends on an HTTP adapter or optional package
- **THEN** the guidance names that dependency and tells the consumer to verify compatibility for the project's selected versions

#### Scenario: Consumer chooses test infrastructure
- **WHEN** a consumer tests a NestJS feature
- **THEN** the guidance uses the project's configured test stack and does not require a particular runner, database, or ORM

### Requirement: NestJS module assets are complete, searchable, and static

The module SHALL use canonical manifest discovery, declare every shipped file and an exact recursive character count, expose its README, rules, and examples to existing browse flows, and keep examples inert when displayed.

#### Scenario: Search and browse NestJS guidance
- **WHEN** a consumer searches for the canonical ID or a documented NestJS alias and opens the result
- **THEN** the module appears once with its manifest metadata and declared static guidance assets

#### Scenario: Browse a NestJS example
- **WHEN** the CLI or GUI displays an example file
- **THEN** it returns the example as text without importing, executing, or contacting an external service
