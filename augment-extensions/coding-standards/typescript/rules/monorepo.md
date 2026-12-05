# TypeScript Workspaces and Project Boundaries

A monorepo is an organizational choice, not a TypeScript feature. TypeScript can check multiple projects with project references, but it does not choose a package manager, dependency graph, task runner, release policy, or runtime.

## Contents

- [Choose the boundary first](#choose-the-boundary-first)
- [Project references](#project-references)
- [Shared configuration](#shared-configuration)
- [Package APIs and dependency direction](#package-apis-and-dependency-direction)
- [Optional example](#optional-example)

## Choose the boundary first

Use separate packages when they have an independent public API, runtime, build, release, ownership, or dependency boundary. Keep code in one TypeScript project when separate packages would only add versioning and build coordination without improving ownership or reuse.

Do not create a monorepo because TypeScript requires one. Choose workspace, package-manager, task-runner, and release tools based on existing team practice and deployment needs. This guide does not require pnpm, npm workspaces, Turborepo, Nx, or Changesets.

## Project references

Project references let one tsconfig describe dependencies between TypeScript projects. With composite projects, tsc --build can build referenced projects in dependency order and reuse their declaration outputs. References do not publish packages, install workspace links, or replace the package manager's dependency graph.

Use references when project boundaries and incremental build behavior provide a concrete benefit. Keep a root solution config small and list its references. Declare actual dependencies between referenced projects. Avoid a reference cycle; split shared types or revisit the package boundary instead.

For example, a solution config can name the projects while a dependent project's config names its referenced dependency:

```json
{
  "files": [],
  "references": [
    { "path": "./packages/core" },
    { "path": "./packages/app" }
  ]
}
```

This describes TypeScript's build graph. The workspace package manager and the runtime still need their own package and resolution configuration.

The [optional example](../examples/monorepo-config/README.md) demonstrates strict shared checking and references only. It does not select a runtime module format or package manager. Adapt the settings to the consuming project.

## Shared configuration

A base tsconfig can centralize stable checking choices such as strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes, and naming of common path conventions. Do not put environment-specific target, lib, module, moduleResolution, JSX, types, rootDir, or outDir into a shared base unless every inheriting project intentionally uses those settings.

Keep the compiler version consistent across related packages unless a tested compatibility requirement says otherwise. Review lockfiles and package manager constraints before changing the shared compiler. A shared configuration can enable new errors across the workspace; roll it out in bounded steps when needed.

## Package APIs and dependency direction

Treat each published or independently consumed package as an API. Export only supported entry points and ensure package.json exports, declaration outputs, and runtime files agree. Avoid importing another package's private src paths. Test consumers against built output, not only source aliases.

Keep dependency direction acyclic and visible. Shared packages should not depend on application code. Avoid catch-all shared packages that collect unrelated types; such packages create implicit coupling.

Do not use TypeScript path aliases as a runtime resolution mechanism. A compiler paths mapping changes how the checker resolves imports; it does not automatically rewrite emitted JavaScript. Confirm that the runtime or bundler resolves the same specifier.

## Optional example

The accompanying configuration sample is illustrative. It has no workspace manager or task-runner dependency. Each package config sets build details locally, and the root solution config lists the project references. Its shared base includes checking options only. Run it with a compatible TypeScript compiler using tsc --build tsconfig.solution.json from the example directory, then clean the example's dist folders.

## References

- [Project References](https://www.typescriptlang.org/docs/handbook/project-references.html)
- [Modules Reference](https://www.typescriptlang.org/docs/handbook/modules/reference.html)
- [Publishing Declaration Files](https://www.typescriptlang.org/docs/handbook/declaration-files/publishing.html)
