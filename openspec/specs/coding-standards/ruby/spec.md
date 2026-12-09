# Ruby Coding Standards Specification

## Purpose

Define the scope and compatibility contract for the optional Ruby language guidance module.

## Requirements

### Requirement: Ruby guidance follows the consuming project's supported baseline

The Ruby module SHALL provide actionable, project-agnostic guidance for Ruby language code. It SHALL identify Ruby as a language, record a dated release-status snapshot, and defer to the consuming project's pinned runtime, API contracts, and established conventions.

#### Scenario: Use the module in a maintained Ruby project

- GIVEN a project declares one or more supported Ruby versions
- WHEN an engineer applies the module's guidance
- THEN syntax and APIs are checked against the project's supported baseline
- AND preview features are not presented as stable production requirements

### Requirement: Ruby guidance covers language, quality, and security boundaries

The module SHALL address organization, idioms, object design, collections, resource lifecycle, exceptions, gems and public APIs, testing, optional tooling, concurrency, security, performance, and observability.

#### Scenario: Select optional tools

- GIVEN a project has existing test, lint, format, or type-check tools
- WHEN the Ruby module is applied
- THEN the project's selected tooling remains authoritative
- AND Minitest, RSpec, RuboCop, RBS, Sorbet, and Steep are not implied as required dependencies

#### Scenario: Review unsafe external input

- GIVEN external data can reach Ruby code, a process, a deserializer, or a filesystem path
- WHEN the module is used to review the boundary
- THEN the guidance requires validation and safe handling without eval or unsafe object deserialization

### Requirement: Ruby module assets are complete and safely browseable

The module SHALL keep its manifest, metadata, version, file inventory, documentation, and recursive character count synchronized. Its examples SHALL be static, focused, safe to inspect, and explicit about their runtime or external setup.

#### Scenario: Validate the module inventory

- GIVEN a declared module path is unsafe, missing, or not a file
- WHEN repository validation runs
- THEN validation fails with a useful error

#### Scenario: Browse the packaged Ruby module

- GIVEN the installed package includes a valid Ruby manifest
- WHEN a user searches and browses the module
- THEN its README, rules, and examples are available as static content
- AND browsing does not execute examples or install Ruby packages
