# TypeScript Naming Conventions

Choose names that expose intent and keep the established conventions of the consuming project. The patterns below are defaults for this module, not compiler rules.

## Contents

- [Values and functions](#values-and-functions)
- [Types and members](#types-and-members)
- [Files and exports](#files-and-exports)
- [Generics and abbreviations](#generics-and-abbreviations)

## Values and functions

Use `camelCase` for variables, parameters, functions, methods, and object properties. Prefer names that carry domain meaning and include units when numbers could be confused.

```ts
const requestTimeoutMs = 2_000;
const userProfile = await loadUserProfile(userId);

function hasWritePermission(role: Role): boolean {
  return role === "editor" || role === "admin";
}
```

Use `UPPER_SNAKE_CASE` only if the repository reserves it for process-wide constants. A `const` binding prevents rebinding; it does not freeze an object. Treat configuration objects and values whose meaning depends on scope as ordinary camel case unless local style says otherwise.

Use a verb for an operation (`parseMessage`, `saveDraft`) and a predicate form for a boolean (`isReady`, `hasAccess`, `canRetry`). Name an asynchronous function for its result or operation, not just for the fact that it returns a promise.

## Types and members

Use `PascalCase` for classes, interfaces, type aliases, enums, and type parameters. Prefer descriptive names for public or multi-parameter generics. Short names such as `T` and `K` are clear for local, familiar relationships.

```ts
interface UserRepository {
  findById(id: UserId): Promise<User | undefined>;
}

type Result<Value, Failure> =
  | { readonly ok: true; readonly value: Value }
  | { readonly ok: false; readonly error: Failure };
```

Do not add an `I` prefix to interfaces by default. TypeScript uses structural compatibility, so choose `interface` or `type` for the shape and composition the code needs, not to imply nominal identity. See [Type Patterns](type-patterns.md).

Use the project's established convention for enum member casing. Prefer a string union when a compile-time set is enough and a runtime enum object is not needed. Enum members and string union values are public API values when consumers observe them, so avoid renaming them casually.

Use `#privateName` when JavaScript runtime privacy is required. TypeScript's `private` keyword is generally enforced by the type checker and is not equivalent to ECMAScript `#` privacy at runtime. Do not require an underscore prefix for `private` fields unless the codebase uses that style.

## Files and exports

Follow the repository's file naming, test suffix, and directory conventions. In a new project, lowercase kebab-case is a readable default for multiword file names, but framework and platform loaders may require another spelling.

Name a module after its primary concept or public entry point. Keep exported names stable and avoid exporting internal helpers only to make tests convenient. Choose named or default exports consistently with the package and toolchain conventions.

## Generics and abbreviations

Use common abbreviations such as `id`, `url`, and `http` when their meaning is clear in context. Define project-specific abbreviations once and use them consistently.

Prefer semantic generic names when several type parameters interact:

```ts
type Lookup<Key, Value> = (key: Key) => Value | undefined;

function mapValue<Input, Output>(
  input: Input,
  transform: (value: Input) => Output,
): Output {
  return transform(input);
}
```

Avoid names that repeat the type without adding meaning, and avoid encoding implementation details or version numbers in public type names unless they are part of the contract.
