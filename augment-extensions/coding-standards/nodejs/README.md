# Node.js Coding Standards

Version 1.0.0 provides project-agnostic guidance for the Node.js runtime and server-side development. It is designed to link on its own or alongside JavaScript, TypeScript, Jest, Next.js, or another framework module.

## Overview

Use these rules for Node.js-specific decisions: runtime compatibility, package module formats, package entry points, asynchronous resources, process lifecycle, filesystem and streams, child processes, configuration, diagnostics, security, testing, and operations.

This module does not replace general JavaScript syntax guidance or a framework's rules. Inspect the consuming project's manifests, lockfile, test setup, CI matrix, deployment target, and actual source before choosing an API or changing a runtime. The consuming project remains the authority for supported Node.js versions and package-manager choices.

## Runtime compatibility evidence

The Augment Extensions CLI root package declares `engines.node` as `>=16.0.0` for that package. That repository-specific declaration is not a recommendation for new production services and does not establish the supported APIs of another project. This module imposes no universal Node.js minimum. Check each consumer's engine range, lockfile, CI and deployment versions, native dependencies, and the current [Node.js release schedule](https://nodejs.org/en/about/previous-releases).

The official schedule checked on 2026-12-11 lists Node.js 22, 24, and 26 as LTS release lines and 27 as Alpha. The release page says production applications should use Active or Maintenance LTS. These are a dated snapshot, not a permanent compatibility guarantee. Recheck the current schedule before changing a project's runtime.

## Installation

Link the module directly:

```bash
augx link coding-standards/nodejs
```

Inspect it without linking:

```bash
augx show coding-standards/nodejs
augx search nodejs
```

In `augx gui`, use **Browse Coding Standards & Tools** or search for `Node.js` to view the module and manage its project link.

## Usage

1. Confirm the project's Node.js engine range, package manager and lockfile, build and test scripts, CI matrix, deployment targets, operating systems, and native modules.
2. Select only the rule files relevant to the change. Use the JavaScript or TypeScript module for language-level concerns and framework modules for framework-specific behavior.
3. Treat version-sensitive APIs as conditional until the project's supported runtime and tests cover them.
4. Use the examples as focused source patterns. They do not install packages, contact services, or run during module discovery and browsing.

## Contents

- [Runtime baselines](rules/01-runtime-baselines.md): consumer constraints, LTS policy, feature support, and dependency compatibility.
- [Modules and package interfaces](rules/02-modules-and-package-interfaces.md): CommonJS, ECMAScript modules, package metadata, exports, and dependency management.
- [Asynchronous work and lifecycle](rules/03-asynchronous-work-and-lifecycle.md): promises, events, cancellation, streams, the event loop, and resource ownership.
- [Errors, configuration, and shutdown](rules/04-errors-configuration-and-shutdown.md): error boundaries, environment configuration, process events, and graceful termination.
- [Filesystem, streams, and process boundaries](rules/05-filesystem-streams-and-process-boundaries.md): paths, buffers, file I/O, backpressure, child processes, and untrusted inputs.
- [Testing, diagnostics, and performance](rules/06-testing-diagnostics-and-performance.md): project-selected test runners, observability, profiling, and maintenance.
- [Examples](examples/README.md): a package-format example, validated non-secret configuration, and a bounded fixed-argument child process.
- [Official sources](sources.md): Node.js documentation checked on 2026-12-11.

## Relationship to adjacent modules

- [JavaScript Coding Standards](../js/README.md) covers language-level JavaScript and browser-facing practices. Use this module for Node.js runtime and server-side boundaries.
- [TypeScript Coding Standards](../typescript/README.md) covers type-system and compiler decisions. Node.js runtime compatibility remains a separate concern.
- [Jest Coding Standards](../jest/README.md) covers Jest-specific behavior. Use the consumer's configured runner unless Jest is already selected.
- [Next.js Coding Standards](../nextjs/README.md) owns Next.js runtime and framework behavior. Apply Node.js guidance only at server-side runtime boundaries that are not framework-specific.

None of these modules is a dependency of this one.

## Character count

The verified count covers every file in this module directory, including manifests, documentation, rules, and examples. See `module.json` and `metadata.json` for the exact count.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).
