# Specification: Angular Coding Standards

## Purpose

Provides optional project-agnostic guidance for Angular application development, complementing general TypeScript guidance with framework-specific practices.

## ADDED Requirements

### Requirement: Angular guidance is independently discoverable

The repository SHALL provide a valid `coding-standards/angular` module with synchronized metadata, explicit file inventory, documentation, focused rules, and useful static examples. The module SHALL identify Angular as a framework and SHALL keep general TypeScript guidance in the separate TypeScript module.

#### Scenario: Inspect the Angular module

- **WHEN** a user discovers or opens `coding-standards/angular`
- **THEN** the canonical ID, display name, version, description, file list, documentation, rules, examples, and character counts agree
- **AND** the module explains its compatibility boundary and points to official Angular documentation

### Requirement: Angular practices are version-aware and actionable

The module SHALL describe practical Angular patterns for supported project versions, including standalone components, templates, dependency injection, lifecycle, signals and RxJS, forms, routing, HTTP, validation, errors, security, accessibility, testing, performance, SSR, and hydration. It SHALL identify version-specific APIs and SHALL NOT prescribe project dependencies or settings without a project need.

#### Scenario: Apply guidance to an existing Angular project

- **WHEN** an engineer uses the module in a project with a pinned Angular toolchain
- **THEN** the guidance directs them to confirm the Angular, TypeScript, Node.js, and RxJS compatibility matrix for that pinned version
- **AND** it distinguishes APIs available in the example baseline from version-specific alternatives

### Requirement: Examples remain static and safe to browse

The module SHALL include small examples that illustrate its rules without forming a full application, installing dependencies, contacting external services, or executing during discovery, browsing, linking, or unlinking.

#### Scenario: Browse a module example

- **WHEN** a user opens an example through the CLI or GUI
- **THEN** Augx displays the file as static text and does not execute it or modify project configuration

### Requirement: Module validation reports incomplete declared assets

When `module.json` declares an explicit `files` array, module structure validation SHALL report malformed declarations, unsafe paths, and missing files as errors.

#### Scenario: Declared file is missing

- **GIVEN** a module manifest declares an asset that is absent
- **WHEN** the module is validated
- **THEN** validation identifies the missing declared asset and fails
- **AND** it does not report the module as structurally valid
