# Project Baselines and Feature Structure

NestJS projects combine framework packages, TypeScript compilation, a Node.js runtime, an HTTP adapter, and deployment infrastructure. Confirm that combination before choosing an API or copying an example. This module adds Nest-specific guidance to the consuming project's existing [TypeScript standards](../../typescript/README.md) and [Node.js standards](../../nodejs/README.md).

## Confirm the project baseline

Before changing framework code, inspect the lockfile, package manifest, Nest CLI configuration, TypeScript configuration, build scripts, and deployment target. Record the versions of `@nestjs/common`, `@nestjs/core`, the platform adapter, Node.js, TypeScript, and optional Nest packages that the change touches. Check the official compatibility documentation for those exact versions.

Treat these as project decisions, not module defaults:

- NestJS and Node.js supported versions, including the support policy used by the project.
- TypeScript version, decorator settings, module format, path aliases, and emitted import behavior.
- Express, Fastify, or another adapter, plus its middleware and request or response types.
- Package manager, workspace layout, build and deployment commands, signals, health probes, and process model.
- Validation, authentication, persistence, queue, logging, and test packages already selected by the application.

NestJS documentation is updated continuously. Check the API reference that matches the project's installed package version. Mark newer or adapter-specific APIs as conditional, and do not turn a feature shown in a current guide into a minimum-version promise.

## Organize by feature ownership

Use modules to group a cohesive application capability. A feature module should own its controller, use-case providers, and infrastructure adapter unless another module deliberately exposes a dependency. Keep the root module focused on composing application features and process-wide configuration.

Treat a module's exported providers as its public API. Keep implementation providers private. A consumer should import the module that owns a dependency rather than registering the same provider class again and creating a second instance.

Avoid cycles between feature modules. Move shared contracts to a small boundary module, invert a dependency through a token, or publish an event when that better represents the relationship. Use `forwardRef()` only when a real bidirectional relationship cannot be removed. Circular provider creation order is not a contract to depend on.

## Keep HTTP concerns at the edge

Controllers translate transport input to application calls and select the response contract. Providers own application behavior and dependencies. Persistence and external services stay behind provider boundaries. Avoid putting business rules, database transactions, or process lifecycle state in a controller.

Keep response mapping explicit where it is part of the public API. Do not expose persistence entities merely because they are already available from a provider. The request pipeline and validation responsibilities are covered in [rule 03](03-controllers-validation-and-request-pipeline.md), while persistence and shutdown boundaries are covered in [rule 06](06-persistence-async-and-shutdown.md).

## Use globals sparingly

Import dependencies explicitly so the module graph shows what a feature uses. A global module can reduce repetitive imports for stable, application-wide infrastructure, but it hides dependencies and expands coupling. Register it once and export only the small set of providers that truly need that scope.

Use a dynamic module when a reusable integration needs consumer-supplied configuration or an asynchronous configuration provider. Keep feature modules static when their graph does not vary. Verify exact registration methods against the installed Nest package.
