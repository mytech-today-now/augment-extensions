# Jest Testing Standards

## Overview

Independently linkable, project-agnostic guidance for configuring, writing, maintaining and diagnosing Jest tests in JavaScript and TypeScript projects. Canonical ID: `coding-standards/jest`. Manifest name: `jest-standards`. Version: `1.0.0`.

Jest is a testing framework, not a programming language. Keep general JavaScript, TypeScript and framework conventions in their existing modules. This module adds Jest-specific execution, isolation, assertion and diagnostic practices without requiring another guidance module.

## Setup and compatibility

Linking supplies static guidance. It does not install Jest, change consumer scripts or configuration, run examples, or contact a provider. Browsing assets in `augx gui` is also static. Use an initialized Augx project and a CLI that supports ordinary coding-standards modules; metadata retains the established Augment minimum `1.0.0`.

Discover the consumer's actual Node, Jest, TypeScript, transformer, framework adapter and package-manager versions before applying a recipe. Augx's CLI runtime minimum is Node 16.0.0. The runnable examples target Jest 30.5.2 and Node versions supported by that release. This is an example baseline, not an instruction to upgrade a consuming application's runner. The CLI runtime and example runner have separate Node contracts; follow the consumer's versions.

The TypeScript example uses TypeScript 5.9.3, ts-jest 29.4.15 and explicit `@jest/globals` 30.5.2 imports, plus a separate `tsc --noEmit` check. It avoids relying on ambient Jest or Vitest globals. Match runtime packages and types to the project's Jest major. See the [example guide](examples/README.md) for exact versions, placement and commands.

Jest 30 raises the Node minimum to 18.14 and its TypeScript type definitions require TypeScript 5.4 or newer. It also changes discovery defaults, removes deprecated matcher aliases and uses a newer JSDOM. The supplied examples exercise Jest 30.5.2; a consumer using another major should treat its own upgrade as a separate, tested migration. See the [official Jest 30 upgrade guide](https://jestjs.io/docs/upgrading-to-jest30).

## Usage

From a consumer project initialized with `augx init`:

```sh
augx list
augx search Jest
augx search jest-standards
augx show module coding-standards/jest
augx show module coding-standards/jest README.md
augx show module coding-standards/jest rules/03-mocks-and-time.md
augx validate coding-standards/jest
augx link coding-standards/jest
augx list --linked
augx gui
augx unlink coding-standards/jest
```

In a source checkout, replace `augx` with `node cli/dist/cli.js` after building. In the terminal manager, Search Modules accepts canonical IDs, manifest/display names, descriptions and tags without regard to case. Select this canonical ID, review changes and confirm linking. Browse Module Details and Usage exposes README, rules and example source. Back or Cancel returns without a mutation. Use `augx gui --project <directory>` for an explicit project directory; ancestor scope resolution still applies.

Optionally combine with `coding-standards/typescript` or the applicable framework module. Existing `augx export --target all` and `augx link coding-standards/jest --mirror cursor` distribute static guidance through the shared export/mirror services. Neither executes examples. `augx unlink coding-standards/jest` removes its link and tracked mirrors, subject to existing hand-edit protections.

## Contents

| File | Purpose |
|---|---|
| `module.json`, `metadata.json` | Synchronized identity, tags, complete inventories and recursive count |
| `README.md`, `CHANGELOG.md` | Scope, compatibility, commands, references and release history |
| `rules/01-baseline-and-configuration.md` | Discovery, layout, setup, aliases, transforms and multiple runners |
| `rules/02-test-design-and-async.md` | Behavior contracts, matchers, tables, promises, callbacks and cleanup |
| `rules/03-mocks-and-time.md` | Functions, spies, modules, fake clocks and restoration |
| `rules/04-typescript-esm-and-environments.md` | CommonJS/ESM boundaries, type checks, Node, DOM and adapters |
| `rules/05-coverage-ci-and-diagnosis.md` | Coverage, snapshots, reproducibility, resources and diagnosis |
| `examples/README.md` | Disposable example setup and expected results |
| `examples/javascript/package.json`, `jest.config.cjs` | Private CommonJS fixture scripts and isolated Jest collection |
| `examples/javascript/cart.cjs`, `cart.spec.cjs` | Validated domain behavior, async success/failure and dependency mocks |
| `examples/javascript/reminder.cjs`, `reminder.spec.cjs` | Fake time, microtasks, spy restoration and timer cancellation |
| `examples/typescript/package.json`, `jest.config.cjs`, `tsconfig.json` | Private ts-jest fixture and independent strict type checking |
| `examples/typescript/quantity.ts`, `quantity.spec.ts` | Typed domain contract with valid and invalid inputs |

The complete relative file inventory is in `module.json`. Metadata groups rules, examples and documentation. Example directories contain no `module.json` and are not additional Augx modules. The `.spec` filenames are outside Augx's Jest `__tests__/**/*.test.ts` and Vitest `tests/**/*.test.ts` collection patterns. Do not rename them into the host suite unintentionally.

## Troubleshooting

- Missing discovery: use the current checkout-local CLI or inspect the installed package version. Search `jest-standards`; validate the canonical ID. No GUI registry entry is needed.
- Tests missing or collected twice: inspect `jest --showConfig` and `jest --listTests` with the intended explicit config. Check `rootDir`, `roots`, extensions, ignores and competing Vitest patterns.
- Import or transform errors: confirm package `type`, file extensions, transformer output and module format agree. A TypeScript alias alone does not configure Jest resolution.
- DOM environment missing: Jest 29 requires a separately installed compatible `jest-environment-jsdom` package. Do not switch all server tests to a DOM environment to hide an error.
- Hanging or flaky tests: await work, close resources and restore timers/spies. Use targeted diagnosis from rule 05 before raising timeouts or forcing exit.
- Count mismatch after editing: use `calculateModuleCharacterCount` from the built module-system utility, including every file. Update both JSON counts and the README count until stable; retain module-scoped LF checkout rules. Do not run installs inside the shipped source example directories.

## Character Count

The exact recursive count is 41,565. It includes both metadata files, this documentation and all example source. The count uses JavaScript string length, as implemented by the repository's `calculateModuleCharacterCount`. Module-scoped `.gitattributes` enforces LF for reproducible Windows/Linux checkouts.

## Official references

Read the version matching the consumer. The supplied examples target Jest 30.5.2. Rule sections retain Jest 29.7-specific API notes where needed; use the matching documentation for the consumer's runner and the upgrade guide when moving from 29 to 30.

- [Jest 29.7 getting started](https://jestjs.io/docs/29.7/getting-started): runner setup and TypeScript choices.
- [Jest 29.7 configuration](https://jestjs.io/docs/29.7/configuration): discovery, transforms, environment and coverage options.
- [Jest 29.7 ESM](https://jestjs.io/docs/29.7/ecmascript-modules): experimental ESM execution and module mocking.
- [Jest 29.7 Jest object](https://jestjs.io/docs/29.7/jest-object): mocks, spies, restoration and asynchronous fake timer APIs.
- [Jest 29.7 CLI](https://jestjs.io/docs/29.7/cli): selection, CI, workers and diagnostics.
- [ts-jest 29.4 options](https://kulshekhar.github.io/ts-jest/docs/getting-started/options): explicit transform configuration, diagnostics and compiler options.
- [Jest 30 migration](https://jestjs.io/docs/upgrading-to-jest30): runtime, types, matchers, discovery and DOM changes.

## Version

1.0.0. See [CHANGELOG.md](CHANGELOG.md).
