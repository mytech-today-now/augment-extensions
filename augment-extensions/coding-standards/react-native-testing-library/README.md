# React Native Testing Library Standards

Project-agnostic guidance for writing and maintaining user-oriented component tests with React Native Testing Library (RNTL).

## Overview

This independently linkable module covers RNTL setup, renderer and runner compatibility, component rendering, accessible queries, interactions, asynchronous state, focused mocks, cleanup, and the evidence limits of JavaScript component tests. It complements the general [React](../react/README.md), [Jest](../jest/README.md), and [Appium](../appium/README.md) modules without replacing them.

Canonical ID: `coding-standards/react-native-testing-library`. Manifest name: `react-native-testing-library-standards`. Version: `1.0.0`.

## Scope and compatibility

The current documentation snapshot was checked on 2026-12-26 against RNTL 14.1.1. Its package metadata declares React 19 or newer, React Native 0.78 or newer, `test-renderer` 1.x, and Node.js `^22.13.0 || >=24`; Jest 29 or newer is an optional peer. The Test Renderer version must match the React minor. RNTL documents the React Native Jest preset as its supported runner setup. This dated snapshot is not a universal compatibility guarantee.

The example snapshot uses RNTL 14.1.1, React 19.3.1, React Native 0.89.1, `test-renderer` 1.3.4, Jest 30.5.2, and Node.js `^22.13.0 || >=24`, matching the RNTL repository package metadata checked on that date. Follow the consuming project's lockfile and the official compatibility guidance for its exact React, React Native, RNTL, Test Renderer, Node.js, runner, and transform versions.

RNTL v14 requires React 19 and uses async `render`, `renderHook`, `fireEvent`, and related update APIs. RNTL v13 supports a different compatibility line and uses synchronous APIs by default; v13.3 also provided opt-in async variants. Do not copy a v13 example into a v14 project or infer an application's upgrade path from this module.

## Installation and setup in a consuming project

RNTL is published as `@testing-library/react-native`. For the checked v14 example snapshot, add the package and a `test-renderer` version aligned with the project's React minor using its existing package manager. Do not install a renderer version selected only by this example if the project uses another React minor.

Start from the consuming app's current React Native Jest preset and Babel configuration. RNTL documents the `react-native` Jest preset as supported. Other runner presets or transforms require their own current compatibility evidence. Linking or browsing this Augx module installs nothing and changes no consuming project configuration.

RNTL supplies its Jest matchers when a test imports from `@testing-library/react-native`. Default imports automatically register cleanup after each test when the runner provides `afterEach`; the `/pure` entry point opts out and requires explicit awaited cleanup. See [setup and isolation](rules/02-setup-and-isolation.md).

## Contents

| File | Purpose |
|---|---|
| `rules/01-baseline-and-compatibility.md` | Project baselines, version lines, and compatibility checks |
| `rules/02-setup-and-isolation.md` | Dependencies, runner setup, cleanup, and isolated state |
| `rules/03-render-providers-and-state.md` | Rendering, shared wrappers, context, and test fixtures |
| `rules/04-queries-and-accessibility.md` | Query choice, semantics, labels, roles, and test IDs |
| `rules/05-user-interactions-and-events.md` | `userEvent`, `fireEvent`, and event boundaries |
| `rules/06-async-state-and-timers.md` | Async UI, `findBy*`, `waitFor`, promises, and timers |
| `rules/07-mocks-snapshots-and-diagnostics.md` | Focused mocks, snapshots, and useful failure output |
| `rules/08-native-and-device-boundaries.md` | Renderer limits, accessibility claims, and device test boundaries |
| `examples/README.md` | Synthetic form component, success and failure tests, and a provider wrapper |
| `sources.md` | First-party references and date checked |

Examples are static documentation. They do not include application credentials, private data, live service calls, or a bundled React Native application.

## Usage with Augx

```sh
augx search RNTL
augx show coding-standards/react-native-testing-library
augx validate coding-standards/react-native-testing-library
augx link coding-standards/react-native-testing-library
augx gui
augx unlink coding-standards/react-native-testing-library
```

The terminal manager reads the declared README, rules, sources, and examples as static text. It does not execute module content or install the RNTL toolchain.

## Character Count

The verified recursive character count is 39555 characters. It includes all files in this module and is calculated with the repository's `calculateModuleCharacterCount` utility.

## Version

`1.0.0`. See [CHANGELOG.md](CHANGELOG.md).
