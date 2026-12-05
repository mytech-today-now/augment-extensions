# TypeScript Features by Compiler Version

Use language features supported by the consuming project's pinned TypeScript compiler, JavaScript runtime, and build tool. A newer syntax feature may need a newer compiler, runtime support, or emitted helper. Do not upgrade a project just to adopt a feature.

**Version snapshot:** the official TypeScript 6.0 release notes were checked on 2026-12-04. The repository's installed compiler for this module work is TypeScript 5.9.3. The included code examples target TypeScript 5.0 or later and are checked separately.

## Contents

- [Feature guide](#feature-guide)
- [Decorators need a mode check](#decorators-need-a-mode-check)
- [Using declarations need runtime support](#using-declarations-need-runtime-support)
- [Upgrade deliberately](#upgrade-deliberately)

## Feature guide

| Feature | Minimum TypeScript version | Good fit | Check before use |
|---|---:|---|---|
| `satisfies` | 4.9 | Check a value against a contract while keeping useful inferred details | It is a static check and can contextually type an expression. It does not validate data at runtime. |
| `const` type parameters | 5.0 | Preserve literal inference for an API that benefits from precise input types | It can make inferred types readonly and more specific. Keep constraints compatible with readonly inputs. |
| Standard decorators | 5.0 | Decorate classes and members using the newer decorator model | This model differs from the legacy `experimentalDecorators` mode and has different type and emit behavior. |
| Explicit resource management, `using` | 5.2 | Dispose resources whose objects implement the disposal protocol | Check the runtime or polyfill for the required disposal symbols and verify target and emit behavior. |
| `NoInfer<T>` | 5.4 | Prevent one argument from becoming an inference source when another argument should determine a type parameter | Use only when it makes the API's inference contract clearer. |
| Inferred type predicates | 5.5 | Let the compiler infer a predicate for some simple boolean-returning functions | Inspect the inferred type; do not use it as a substitute for a runtime check of an external value. |

Confirm the exact feature details in the linked release notes. This table is a navigation aid, not a substitute for the compiler version in the project.

### `satisfies` and literal-preserving APIs

Use `satisfies` for static configuration and registries when you want both a conformance check and useful inference. Use an annotation instead when consumers should see only the broader declared contract.

```ts
type Method = "GET" | "POST";
type Route = { method: Method; path: string };

const routes = {
  health: { method: "GET", path: "/health" },
} satisfies Record<string, Route>;

routes.health.method; // "GET"
```

It remains possible for a type assertion or later mutation to violate a runtime expectation. Keep external input validation separate. See [Type Patterns](type-patterns.md).

### `const` type parameters

A `const` type parameter asks the compiler to prefer const-like inference for inline arguments. It does not make a value immutable at runtime and does not require every caller to pass a literal.

```ts
function defineNames<const Names extends readonly string[]>(names: Names): Names {
  return names;
}

const names = defineNames(["Ada", "Lin"]);
// readonly ["Ada", "Lin"]
```

Avoid requiring literal precision if callers need ordinary mutable arrays or broad strings. Keep the simpler generic when exact literals do not improve the API.

## Decorators need a mode check

TypeScript 5.0 supports the newer ECMAScript decorator model and continues to support legacy decorators with `experimentalDecorators`. These models are not interchangeable. The newer model does not support parameter decorators and is not compatible with `emitDecoratorMetadata`; many existing frameworks depend on the legacy behavior.

Before changing decorator syntax or configuration, inspect the project's compiler options and framework documentation. Do not copy a decorator implementation across modes without checking its signature, emit, and runtime behavior. See the official [Decorators handbook](https://www.typescriptlang.org/docs/handbook/decorators) and [TypeScript 5.0 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html).

## Using declarations need runtime support

`using` and `await using` model deterministic resource disposal at scope exit. A resource must implement the corresponding synchronous or asynchronous disposal protocol. TypeScript can check declarations, but the runtime must provide the required symbols and execution behavior, or the application must supply compatible support.

Use ordinary `try`/`finally` when it is more portable or makes cleanup order clearer. Check the target runtime and the official [TypeScript 5.2 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-2.html) before adopting explicit resource management.

## Upgrade deliberately

TypeScript 6.0 is an official transition release toward the planned TypeScript 7.0 native compiler. Its release notes document option deprecations and changes to some defaults. Treat these as version-specific behavior: check the actual pinned compiler, read the migration notes, and set project-critical options explicitly rather than depending on defaults.

A safe compiler upgrade reviews:

1. The exact `typescript` version in the lockfile and the command used in CI.
2. `tsconfig` inheritance, defaults, deprecated options, and supported build tools.
3. Declaration output and package consumer behavior for libraries.
4. Runtime or bundler behavior for emitted JavaScript and module imports.
5. The project's full type check, tests, and generated artifacts.

Do not describe an upcoming feature, proposal, or release-candidate behavior as a generally available language guarantee.

## References

- [TypeScript 4.9 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html)
- [TypeScript 5.0 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html)
- [TypeScript 5.2 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-2.html)
- [TypeScript 5.4 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-4.html)
- [TypeScript 5.5 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html)
- [TypeScript 6.0 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html)
