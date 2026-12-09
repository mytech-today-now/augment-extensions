# coding-standards/dart Specification

## Purpose

Provides project-agnostic guidance for Dart language code, including a clear minimum language baseline, safe API and asynchronous boundaries, and verifiable examples.

## Requirements

### Requirement: Dart guidance respects the declared compatibility baseline

The module SHALL state that its examples and language guidance target Dart 3.0 or later, while the consuming project's SDK constraints, language version, runtime, platform targets, and dependency support remain authoritative.

#### Scenario: Apply guidance in a Dart package
- **WHEN** an engineer applies the module to a Dart package
- **THEN** the package's SDK constraint and supported-version matrix determine compatibility
- **AND** Dart 3 language features are not used to imply that a project already supports Dart 3

### Requirement: Dart guidance covers typed APIs and safe asynchronous boundaries

The module SHALL cover sound null safety, static types, records and patterns, collections, API contracts, asynchronous errors, stream cleanup, isolate boundaries, and resource lifetimes.

#### Scenario: Review external input and asynchronous work
- **WHEN** external values, futures, streams, files, or isolate messages cross a library boundary
- **THEN** the guidance requires validation, explicit error ownership, and cleanup of owned subscriptions and resources
- **AND** it does not imply that Dart futures provide built-in cancellation

### Requirement: Dart module assets remain complete and browseable

The module SHALL keep its metadata, explicit file inventory, version, documentation, examples, and recursive character count synchronized, and its examples SHALL be static, offline, dependency-free, and non-executing in the GUI.

#### Scenario: Validate and browse a packaged module
- **WHEN** the installed manager discovers the Dart module
- **THEN** it exposes the README, rules, and examples as static assets
- **AND** invalid, missing, or unsafe declared file paths fail validation without changing project links
