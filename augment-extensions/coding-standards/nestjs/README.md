# NestJS Coding Standards

Project-agnostic guidance for building NestJS applications with clear module ownership, dependency injection, request boundaries, security, lifecycle, testing, and operations.

## Overview

This module focuses on NestJS behavior and the framework's application boundaries. The consuming project's supported NestJS, TypeScript, Node.js, package manager, HTTP adapter, deployment platform, and test stack remain authoritative. Optional integrations are labeled as choices rather than module dependencies.

## Contents

The seven focused rules are listed below. The [examples guide](examples/README.md) maps the static Orders feature, its module, provider, controller, DTO, repository boundary, and optional end-to-end test.

Use this module alongside the existing TypeScript and Node.js coding standards. For transport-independent API guidance, see `domain-rules/api-design`. For general security controls, see `domain-rules/security`.

## Key Benefits

- Organizes feature modules, provider ownership, runtime injection tokens, scopes, and lifecycle.
- Places validation, authorization, transformation, errors, and serialization at the right NestJS boundary.
- Covers adapter-sensitive security, configuration, uploads, persistence, shutdown, health, and observability.
- Gives a complete static Orders feature example and optional end-to-end testing pattern.

## Compatibility

The module does not set a consumer version floor. Check the official NestJS documentation for the exact versions of `@nestjs/common`, `@nestjs/core`, the selected platform adapter, Node.js, and TypeScript in the consuming project. Version-sensitive statements and official source pages were checked on 2026-12-17. Current documentation may describe APIs unavailable to an older installation.

## Installation

Link the module to a project with Augx:

```bash
augx link coding-standards/nestjs
```

The module has no installation dependencies. NestJS and optional example packages belong in the consuming project's own dependency policy.

## Rules

- **01-project-baselines-and-feature-structure.md**: Verify the project baseline and organize framework boundaries by feature.
- **02-modules-dependency-injection-and-lifecycle.md**: Own providers, choose tokens and scopes, avoid cycles, and close resources deliberately.
- **03-controllers-validation-and-request-pipeline.md**: Define route contracts and assign validation, auth, and pipeline behavior.
- **04-errors-responses-and-serialization.md**: Keep error and response contracts explicit and safe.
- **05-security-configuration-and-files.md**: Handle credentials, authorization, CORS, uploads, and response data safely.
- **06-persistence-async-and-shutdown.md**: Bound persistence, external calls, background work, and process shutdown.
- **07-testing-health-observability-and-performance.md**: Test Nest boundaries with the project's stack and operate them with useful health and telemetry.

## Examples

The `examples/orders/` files show a Nest feature module, controller, provider, runtime DTO validation, an injection-token repository, and a focused HTTP test. The in-memory repository is an educational adapter for one process only. Replace it with the consuming project's persistence adapter before using the feature in a deployed application.

The end-to-end test is one optional example using `@nestjs/testing`, Vitest, and Supertest with a Nest HTTP adapter available to the test project. Adapt it to the project's configured runner and adapter. The code is static guidance. Browsing it does not execute it or install its packages.

## Testing Guidance

Use the test runner, compiler, and adapter already selected by the application. Nest testing utilities can assemble providers without imposing a particular runner. See [examples/README.md](examples/README.md) for the example file map and prerequisites.

## Character Count

The verified recursive character count is 46,530 characters.

## Version

1.0.0
