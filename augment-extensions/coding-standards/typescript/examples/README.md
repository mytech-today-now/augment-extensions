# TypeScript Examples

These files are small demonstrations of the module rules. They are not a complete app and do not select a web framework, runtime validator, linter, formatter, package manager, or test runner.

## Files

- [type-system.ts](type-system.ts) is a compile-time example of generic relationships, literal inference with satisfies, overloads, discriminated unions, exhaustiveness, and negative type expectations.
- [runtime-boundary.ts](runtime-boundary.ts) accepts unknown values, parses JSON, and validates the fields it uses.
- [monorepo-config/](monorepo-config/README.md) shows a small TypeScript project-reference build graph. It has no workspace manager or task-runner dependency.

## TypeScript baseline

The TypeScript source examples use syntax available in TypeScript 5.0 or later. From the module directory, compile the two root examples with the project's installed compiler:

```sh
tsc --noEmit --strict --noUncheckedIndexedAccess --exactOptionalPropertyTypes --target ES2022 examples/type-system.ts examples/runtime-boundary.ts
```

This command checks types only; it does not run application tests or validate an external service.

The repository validates runtime behavior for the boundary parser in a focused test. The project-reference sample can be built and cleaned with its documented commands. All files are static content when browsed through Augx.
