# TypeScript Compiler, Modules, and Package Tooling

TypeScript configuration connects a static checker to JavaScript emit and a runtime or bundler. A compiling project can still fail to run if module resolution, package exports, or target assumptions do not match the consuming environment.

## Contents

- [Inspect the project first](#inspect-the-project-first)
- [Strictness and safety options](#strictness-and-safety-options)
- [Target, libraries, and emit](#target-libraries-and-emit)
- [ESM, CommonJS, and resolution](#esm-commonjs-and-resolution)
- [Declarations and package APIs](#declarations-and-package-apis)
- [Ambient declarations and references](#ambient-declarations-and-references)
- [Build and lint tools](#build-and-lint-tools)

## Inspect the project first

Before changing a setting, inspect the exact TypeScript version, `tsconfig` inheritance, `package.json`, lockfile, build command, runtime, bundler, and CI command. The source of truth is the configuration actually used for the files being changed. A repository can have several projects with different targets.

Do not copy one global `tsconfig` into a browser app, Node service, library, test suite, and build script. Choose compiler options for the relevant project and verify the command the consumer uses.

## Strictness and safety options

`strict: true` enables the strict-mode family. It includes important checks such as `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, and `useUnknownInCatchVariables`. A new project should usually enable strict checking. For an existing project, turn it on deliberately, fix the resulting errors, and treat the change as a potentially broad migration.

Options worth evaluating separately include:

| Option | Effect | Tradeoff |
|---|---|---|
| `noUncheckedIndexedAccess` | Adds `undefined` to reads through an index signature or unchecked array index | Exposes missing-key and out-of-range cases that may require guards |
| `exactOptionalPropertyTypes` | Distinguishes an omitted optional property from assigning it `undefined` | Can reveal differences in object construction, patch semantics, and serialization |
| `noPropertyAccessFromIndexSignature` | Requires bracket access for properties supplied only by an index signature | Makes dynamic access visible |
| `noImplicitOverride` | Requires `override` on members that override a base class member | Helps make class inheritance changes explicit |
| `noFallthroughCasesInSwitch` | Reports accidental switch fallthrough | Does not replace exhaustive union handling |

Inspect the project's supported compiler version before enabling any option. `strict` may gain checks in future compiler releases, so pin and review compiler upgrades. See the official [`strict` option](https://www.typescriptlang.org/tsconfig/strict.html), [`noUncheckedIndexedAccess`](https://www.typescriptlang.org/tsconfig/noUncheckedIndexedAccess.html), and [`exactOptionalPropertyTypes`](https://www.typescriptlang.org/tsconfig/exactOptionalPropertyTypes.html) references.

## Target, libraries, and emit

`target` controls the JavaScript syntax level the compiler emits when it emits JavaScript. It does not install polyfills or prove that a runtime implements an API. `lib` controls the built-in API declarations visible to the checker; it also does not add those APIs at runtime.

`noEmit` is appropriate when a separate tool emits JavaScript, but keep a separate `tsc --noEmit` or equivalent full type check in CI. Some transpilers remove types without checking them. `isolatedModules` checks constraints needed by per-file transpilers; it is not a replacement for whole-program type checking.

For a published library, consider `declaration` and `declarationMap` based on how consumers debug and resolve the package. `sourceMap` is an emit and deployment choice. Avoid assuming one `target`, `lib`, `outDir`, JSX mode, or source root fits every project.

## ESM, CommonJS, and resolution

Set `module` and `moduleResolution` to describe the runtime or bundler that resolves the emitted imports. TypeScript settings do not convert a package's runtime from CommonJS to ESM by themselves.

- For modern Node.js packages, inspect the package's `type`, file extensions, export conditions, and Node support. `NodeNext` or a supported Node-specific mode models Node's ESM/CommonJS rules.
- For a bundler, use the module and resolution options documented for that bundler and its TypeScript version. `bundler` resolution intentionally models bundler behavior and should not be used to type-check code that will run under Node's stricter resolver without separate verification.
- For CommonJS consumers, keep the package's output format and `exports` conditions aligned. Do not assume `esModuleInterop` makes every runtime import interoperable.
- Use `import type` and `export type` for declarations that should be erased. Keep side-effect imports as value imports. `verbatimModuleSyntax` can make the distinction more explicit when supported by the selected compiler and toolchain.

Package `exports` controls which subpaths consumers can load and may select different files by condition. TypeScript's resolution mode, `types` metadata, declaration files, and runtime exports must agree. Test the built package through the public package entry points rather than importing private source paths.

Read the official [Modules Reference](https://www.typescriptlang.org/docs/handbook/modules/reference.html) and [ESM/CJS interoperability notes](https://www.typescriptlang.org/docs/handbook/modules/appendices/esm-cjs-interop.html) for the selected resolution mode. These rules evolve with Node, TypeScript, and bundlers.

## Declarations and package APIs

A `.d.ts` file describes a JavaScript API; it does not implement one. Prefer compiler-generated declarations for TypeScript libraries unless hand-authored declarations are specifically required. Review the output for accidental exports, inaccessible types, incorrect module paths, and compatibility with supported consumer configurations.

When shipping a library:

1. Keep source exports, declaration exports, and package `exports` synchronized.
2. Check that every advertised subpath resolves to both its runtime file and corresponding types.
3. Avoid exposing internal types that are difficult to construct or change safely.
4. Compile a small consumer against the packed output using the supported module modes.
5. Document the supported TypeScript and runtime ranges.

`types`, `typings`, and conditional `types` entries must point to declarations that match the implementation. Avoid publishing an `exports` map that blocks a documented import path. `typesVersions` can provide version-specific type paths, but adds maintenance cost.

## Ambient declarations and references

Use a narrow ambient declaration when a real JavaScript module lacks usable type declarations or a build tool imports a known asset format. Keep it in the intended project and scope its module pattern tightly. Do not use `declare module "*"` returning `any` to make resolution errors disappear.

```ts
declare module "*.css" {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}
```

Use module augmentation only when extending the declaration of an existing module and when the runtime really provides the extension. Avoid broad global declarations that can conflict with other packages. Prefer imports and exports over namespaces for new module code, except where a runtime or declaration contract requires another form.

## Build and lint tools

Use the project's existing compiler, formatter, linter, bundler, and test runner. These tools solve different problems:

- `tsc` performs TypeScript checking and can emit JavaScript or declarations.
- A transpiler may remove types without checking the whole program.
- A linter can catch patterns outside the compiler's scope.
- A bundler controls runtime packaging and may apply its own module rules.
- A test runner checks runtime behavior for the tests that actually execute.

ESLint, Biome, tsup, Vitest, Jest, and other tools are optional choices, not prerequisites for using TypeScript. Do not add or replace tooling without a project need.

## References

- [TSConfig Reference](https://www.typescriptlang.org/tsconfig/)
- [Compiler Options](https://www.typescriptlang.org/docs/handbook/compiler-options.html)
- [Modules Reference](https://www.typescriptlang.org/docs/handbook/modules/reference.html)
- [Modules Theory](https://www.typescriptlang.org/docs/handbook/modules/theory.html)
- [Publishing Declaration Files](https://www.typescriptlang.org/docs/handbook/declaration-files/publishing.html)
- [Project References](https://www.typescriptlang.org/docs/handbook/project-references.html)
