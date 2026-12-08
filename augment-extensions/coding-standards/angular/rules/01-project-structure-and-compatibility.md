# Project structure and compatibility

Use this rule when creating an Angular application, extracting a feature, reviewing workspace boundaries, or planning a framework upgrade.

## Pin and verify the supported toolchain

- Inspect the Angular packages and lockfile already selected by the project. Check the official compatibility table for that exact Angular patch line before changing TypeScript, Node.js, or RxJS.
- Keep application, compiler, server, and test versions aligned according to the workspace configuration. An Angular major does not accept every TypeScript release, and a globally installed CLI is not evidence that the local project is compatible.
- Prefer features supported by the project's pinned Angular release. Mark APIs such as signal inputs or Signal Forms with their actual minimum version when maintaining shared libraries or rules that span versions.
- During upgrades, use Angular's migration tooling where applicable, inspect the generated diff, run the project's full checks, and treat deprecation warnings as work to resolve before removing compatibility code.

Why: Angular's compiler and framework packages have a published compatibility matrix. Mixing unsupported versions can fail in compilation, runtime behavior, or tooling before application code is reached.

Common failures include upgrading TypeScript independently, copying a current documentation example into an older application, and assuming preview APIs are production ready. Verify the lockfile, local CLI output, compiler build, and version-specific API status.

## Organize around application features

- Keep routes, feature components, data access, and feature-specific state close to the feature that owns them. Create shared code when there are real consumers with the same contract.
- Keep the application bootstrap, global providers, route table, and environment-specific configuration near the application entry point. Keep reusable libraries independent of app-only configuration.
- Use standalone components, directives, and pipes for new work where the project's Angular version supports them. Existing NgModule applications remain valid; avoid a migration solely to make the folder layout look newer.
- Lazy load at route or feature boundaries when it reduces initial work and matches how users navigate. Do not create empty wrapper layers or generic folders that hide ownership.
- Keep public exports deliberate. A package or library barrel is an API boundary, not a reason to export every internal file.

Why: Feature ownership makes dependencies and change impact easier to see. A small app can stay simple; a large one benefits from boundaries that match product capabilities and deployment units.

Verify by following a user action from its route to the component and data boundary. A reviewer should be able to identify who owns each public API, provider, and piece of state.

Example compatibility review record, to be checked against the exact project patch:

```text
Angular: 21.x
TypeScript: 5.9.x, within the Angular 21 compatibility range
RxJS: 7.4 or later, within the Angular 21 compatibility range
Node.js: verify the exact range in the Angular compatibility table
```

## Preserve the consuming project's configuration

- Read the workspace's `angular.json`, `project.json` if used, `tsconfig` chain, build targets, and package scripts before proposing config changes.
- Reuse the existing builder, test runner, lint setup, style system, and package manager unless there is a concrete project need to change one.
- Keep environment-specific values in the project's supported configuration mechanism. Never embed secrets in browser bundles or template values.
- Avoid adding a dependency or changing compiler flags to make an example fit. Adapt the example to the project's actual contract.

Verify configuration changes with the project build and tests that consume the affected target. Document any required target-specific configuration in the feature rather than silently assuming it.
