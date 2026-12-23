# Flutter Coding Standards

Project-agnostic guidance for building Flutter applications with clear widget boundaries, resilient user interfaces, accessible interactions, and maintainable platform integration.

## Overview

This module covers Flutter's widget framework and application concerns. It complements the separate Dart language module, which covers Dart and its SDK without Flutter UI standards. The Flutter metadata intentionally uses Flutter-specific search terms so Flutter searches identify this module without changing Dart search behavior.

The checked stable example baseline is Flutter 3.50.3 with Dart 3.14.3, reviewed on 2026-12-19. This is a reference for examples, not a declared minimum or support guarantee. Always follow the consuming project's `pubspec.yaml`, lockfile, Flutter channel, target platforms, native toolchains, dependencies, and architecture.

## Scope

- Widget composition, identity, keys, rebuilds, and lifecycle ownership
- State management and separation of UI, data, and business concerns
- Responsive and adaptive layout, Material and Cupertino design systems, theming, and navigation
- Forms, validation, localization, and clear loading, empty, success, and error states
- Asynchronous work, cancellation where supported, disposal, networking, storage, isolates, and plugins
- Semantics, assistive technology, keyboard and focus behavior, contrast, motion, and text scaling
- Rendering performance, lazy lists, images, measurement, and profiling
- Platform permissions, untrusted inputs, client secrets, dependency selection, and native boundaries
- Unit, widget, integration, and golden testing with deterministic CI

The module does not require a particular state management, routing, networking, persistence, or code generation package. Optional packages and platform APIs are discussed only where the project chooses them.

## Installation

```bash
augx link coding-standards/flutter
```

Augx stores and exposes the guidance. It does not install Flutter, Dart, packages, editor plugins, platform toolchains, or CI services.

## Contents

### Rules

- **01-project-baseline-and-tooling.md** - SDK constraints, formatting, analysis, and repository conventions
- **02-widget-composition-and-lifecycle.md** - Composition, keys, rebuilds, lifecycle, and resource ownership
- **03-state-management-and-architecture.md** - State ownership and package-neutral application architecture
- **04-layout-navigation-and-theming.md** - Adaptive layout, platform design systems, themes, and navigation
- **05-forms-localization-and-user-feedback.md** - Forms, validation, localization, and user-visible operation states
- **06-asynchronous-work-and-resource-lifecycle.md** - Async work, cancellation, disposal, persistence, and isolates
- **07-accessibility-and-input.md** - Semantics, screen readers, focus, contrast, motion, and text scaling
- **08-rendering-performance.md** - Rebuilds, lists, images, profiling, and measured optimization
- **09-platform-integration-and-security.md** - Plugins, permissions, native boundaries, secrets, and untrusted data
- **10-testing-and-ci.md** - Unit, widget, integration, golden, and CI practices

### Examples

See [`examples/README.md`](examples/README.md) for setup and run instructions.

- **adaptive_notes_app.dart** - A two-layout notes app using a measured width breakpoint and lazy list
- **validated_contact_form.dart** - A complete Material form with input validation and a visible success state
- **async_task_list_app.dart** - A repository-backed `FutureBuilder` with loading, error, empty, success, and retry states
- **resource_timer_app.dart** - A timer-owned widget that updates state and cancels its resource on disposal
- **accessible_contact_form_test.dart** - A deterministic widget test for semantics, validation, and successful submission

## Compatibility

The consuming project's declared Flutter and Dart constraints remain authoritative. Flutter 3.50 introduced standalone `material_ui` and `cupertino_ui` packages as the defaults for new projects. These examples use `material_ui`; the example README describes the project setup needed for that import. Check the Flutter migration guide when working in an older or upgraded application.

## Sources

[`sources.md`](sources.md) records official documentation URLs and the date checked. Version-sensitive guidance should be rechecked against the project's selected stable or supported channel before adoption.

## Usage

Link this module to a project, then inspect or validate it with the existing Augx commands:

```bash
augx link coding-standards/flutter
augx show coding-standards/flutter
augx validate coding-standards/flutter
```

## Character Count

- **Version**: 1.0.0
- **Character Count**: 51,692 characters (recursive canonical count)
