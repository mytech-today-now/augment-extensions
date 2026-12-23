# Spec Delta

## Purpose

Provides project-agnostic guidance for building Flutter user interfaces and applications, with framework-specific lifecycle, platform, accessibility, testing, and performance practices.

## ADDED Requirements

### Requirement: Flutter guidance is distinct and project-aware

The module SHALL provide Flutter framework guidance separately from `coding-standards/dart`. Its examples target stable Flutter 3.50.3 and Dart 3.14.3 as checked on 2026-12-19, while the consuming project's declared SDK, dependencies, platforms, and architecture remain authoritative.

#### Scenario: Apply Flutter guidance to a project with pinned SDKs
- **WHEN** an engineer applies the module to a Flutter project with declared SDK and platform constraints
- **THEN** the project constraints determine compatibility and the module's checked example baseline does not imply support beyond them

### Requirement: Flutter guidance covers application framework concerns without package mandates

The module SHALL cover widget composition and lifecycle, state choices, adaptive UI, navigation, input, localization, asynchronous resources, accessibility, performance, security, platform integration, and testing without requiring a particular optional ecosystem package.

#### Scenario: Use the guidance in a project with existing architecture
- **WHEN** a project already selects its state management, navigation, data, and testing approaches
- **THEN** the module preserves those choices and marks platform- or package-dependent advice as conditional

### Requirement: Flutter assets are discoverable and internally consistent

The module SHALL use the canonical ID `coding-standards/flutter`, searchable Flutter-specific metadata, synchronized inventories and version fields, a correct recursive character count, and complete static documentation and examples.

#### Scenario: Search and inspect Flutter separately from Dart
- **WHEN** an engineer searches for Flutter terms or browses coding standards
- **THEN** the Flutter module appears exactly once under its canonical ID, while Flutter-specific searches do not return the Dart language module

#### Scenario: Validate and browse module assets
- **WHEN** a valid Flutter module is discovered or an invalid inventory is validated
- **THEN** declared documentation and examples are available as static assets and missing, malformed, or unsafe paths fail validation without changing project links
