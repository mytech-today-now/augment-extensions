# coding-standards/rails Specification

## Purpose

Provide optional Rails application guidance for agents working in existing projects while keeping Ruby language guidance and each consuming project's compatibility decisions authoritative.

## Requirements

### Requirement: Rails guidance follows the consuming project's supported baseline

The Rails module SHALL record a dated official documentation context and defer supported Rails, Ruby, database, server, dependency, and deployment choices to the consuming project.

#### Scenario: Apply Rails guidance to a pinned application

- **GIVEN** an application declares Rails and Ruby versions in its dependency lock, runtime configuration, and CI matrix
- **WHEN** an agent applies the module
- **THEN** the declared project versions and conventions remain authoritative
- **AND** version-sensitive APIs are checked against those versions

#### Scenario: Read the module's example context

- **GIVEN** the module documents a current Rails release snapshot and example API context
- **WHEN** a project uses a different supported Rails or Ruby version
- **THEN** the snapshot is treated as dated reference information rather than a universal support promise

### Requirement: Rails guidance covers framework application boundaries

The Rails module SHALL provide actionable guidance for Rails application structure, request handling, persistence, rendering, security, testing, and operations without requiring a single architecture or optional integration.

#### Scenario: Review a Rails application change

- **GIVEN** a change touches routes, controllers, parameters, authorization, Active Record, migrations, views, or request behavior
- **WHEN** an agent uses the module to review the change
- **THEN** the guidance addresses the relevant framework boundary, data integrity, error behavior, and security implications
- **AND** application-specific authorization and established project patterns remain explicit integration points

#### Scenario: Choose an optional Rails integration

- **GIVEN** a project may use jobs, mailers, caching, storage, Action Cable, an API format, or an external service
- **WHEN** the module discusses that capability
- **THEN** it identifies optional Rails components, adapters, and gems without implying they are installed or required

### Requirement: Rails module assets are synchronized and static

The Rails module SHALL keep its identity, declared assets, compatibility notes, version, and recursive character count consistent, and SHALL provide safe examples that browsing never executes.

#### Scenario: Browse Rails examples

- **GIVEN** a user opens the Rails module in the CLI or GUI
- **WHEN** the user selects its README, rules, sources, or examples
- **THEN** the selected assets are displayed as static text
- **AND** browsing does not install Rails, Ruby, gems, databases, or services

#### Scenario: Validate declared Rails assets

- **GIVEN** a module manifest declares an unsafe path, a missing asset, or a directory instead of a file
- **WHEN** the repository's module validator checks the module
- **THEN** validation reports the invalid declaration and does not accept the incomplete module inventory
