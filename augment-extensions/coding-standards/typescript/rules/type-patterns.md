# TypeScript Type System and API Patterns

TypeScript checks JavaScript programs using a mostly structural, intentionally not fully sound type system. Use types to make relationships visible and mistakes easier to find. Do not treat a successful type check as proof that runtime values satisfy a declaration.

## Contents

- [Static types and inference](#static-types-and-inference)
- [Narrowing and runtime checks](#narrowing-and-runtime-checks)
- [Special types and assertions](#special-types-and-assertions)
- [Object shapes, optional properties, and readonly](#object-shapes-optional-properties-and-readonly)
- [Unions, intersections, and exhaustiveness](#unions-intersections-and-exhaustiveness)
- [Functions, callbacks, and variance](#functions-callbacks-and-variance)
- [Generics and type operators](#generics-and-type-operators)
- [Branded types and type-level complexity](#branded-types-and-type-level-complexity)

## Static types and inference

Type annotations and most type declarations are erased from emitted JavaScript. TypeScript generally does not insert checks that validate a value from a request, file, environment variable, database, plugin, or `JSON.parse`. Put runtime checks at those boundaries. See [Security and Performance](security-performance.md).

TypeScript assignability is primarily structural: an object with the required compatible members can be assigned to an object type, even if it has additional members. `interface` and object `type` aliases do not create nominal types. The compiler also permits some unsound assignments for JavaScript compatibility. See the official [Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html) discussion.

Let inference preserve useful information. Add an annotation when it communicates a public contract, prevents an overly broad inference, or clarifies a complex expression. Avoid spelling out a type the compiler already infers clearly.

Literal widening depends on context. A `const` string binding keeps its literal type, while a mutable `let` widens to `string`. Properties inside a mutable object literal usually widen too. `as const` preserves literal values and makes the inferred properties and tuples readonly in the type system; it does not freeze the object at runtime.

```ts
const fixedMode = "safe"; // "safe"
let selectedMode = "safe"; // string

const defaults = { mode: "safe" }; // { mode: string }
const frozenDefaults = { mode: "safe" } as const;
// { readonly mode: "safe" }
```

Contextual typing flows from an expected type into expressions such as callbacks and object literals. Prefer it when it makes a local callback clearer. Check the inferred type in the editor when a generic or overload makes the result surprising.

### Excess property checks

Fresh object literals receive an extra check for misspelled or unexpected properties. This is a typo check, not an exact-object or runtime validation guarantee. After a value is stored in a variable, ordinary structural assignability permits extra properties:

```ts
interface Point {
  x: number;
  y: number;
}

const labeledPoint = { x: 1, y: 2, label: "origin" };
const point: Point = labeledPoint; // structurally compatible

// A direct object literal is checked for the extra property:
// const pointWithTypo: Point = { x: 1, y: 2, lable: "origin" };
```

Use a runtime schema or explicit validation when exact keys matter at a trust boundary.

## Narrowing and runtime checks

Control-flow analysis narrows unions after checks TypeScript understands. Write checks that are true for the runtime value, and keep the check near the operation that depends on it.

```ts
function formatId(id: string | number): string {
  if (typeof id === "string") return id.trim();
  return id.toFixed(0);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
```

`typeof`, equality checks, `instanceof`, discriminants, and the `in` operator can narrow types. Truthiness is not a substitute for checking the exact domain condition: `0`, `""`, and `false` are valid values in many models. An `in` test checks for a property at runtime, including inherited properties. Choose a stronger own-property check if ownership is part of the contract.

A user-defined type predicate such as `value is User` is a promise to the compiler. Its body must establish every invariant represented by `User`. A predicate that only checks one field does not validate the whole object. Use an assertion function only when it performs the corresponding check and throws or otherwise prevents invalid continuation.

## Special types and assertions

| Type or operator | Practical meaning | Guidance |
|---|---|---|
| `unknown` | Any value, but not usable until narrowed | Use at untrusted boundaries and in general-purpose catch handlers. |
| `any` | Disables checking through that value | Contain legacy or generated escape hatches, add a comment, and narrow immediately. Avoid allowing it to spread. |
| `never` | No possible value | Use for unreachable states and exhaustive union checks. |
| `void` | A function's result is intentionally ignored | It is common for callbacks. It is not the same as `undefined` in every assignability context. |
| `null`, `undefined` | Distinct JavaScript values | With `strictNullChecks`, model and handle them explicitly. |
| `as Type` | Compile-time assertion | Emits no validation. Use only when an external invariant is established elsewhere. |
| postfix `!` | Removes `null` and `undefined` from the static type | Emits no check. Prefer a branch, early return, or validated helper. |

Prefer `unknown` over `any` when the value is not yet understood. An assignment from `unknown` to a specific type must be justified by a runtime check or a narrow assertion at a trusted boundary.

Use `satisfies` (TypeScript 4.9+) to check an expression against a contract while keeping the expression's inferred type. It is often useful for configuration and lookup objects:

```ts
type Route = { method: "GET" | "POST"; path: `/${string}` };

const routes = {
  health: { method: "GET", path: "/health" },
  create: { method: "POST", path: "/items" },
} satisfies Record<string, Route>;

routes.health.method; // inferred as "GET"
```

`satisfies` is still a static check. It neither parses nor validates data read at runtime. Its target can contextually type parts of an expression, so it is not a promise that every subexpression retains exactly the type it would have without the operator.

Use `never` to make union handling exhaustive:

```ts
type State =
  | { kind: "loading" }
  | { kind: "ready"; count: number }
  | { kind: "failed"; message: string };

function assertNever(value: never): never {
  throw new Error(`Unhandled state: ${JSON.stringify(value)}`);
}

function describe(state: State): string {
  switch (state.kind) {
    case "loading": return "Loading";
    case "ready": return `Loaded ${state.count}`;
    case "failed": return state.message;
    default: return assertNever(state);
  }
}
```

Keep thrown values and arbitrary JSON out of `any`; see [Error Handling](error-handling.md) and [Testing](testing.md).

## Object shapes, optional properties, and readonly

Use required properties for facts every valid value must contain. An optional property describes possible absence. `property?: T` and `property: T | undefined` are not identical: the second requires the property to exist. With `exactOptionalPropertyTypes`, assigning explicit `undefined` to an optional property is also distinguished from omitting it.

Prefer specific property names to an index signature. A broad signature such as `[key: string]: any` erases useful checks. If arbitrary keys are part of the design, use an appropriate value type, often `unknown`, and consider `noUncheckedIndexedAccess` so a missing lookup is represented as `undefined`.

```ts
interface Environment {
  readonly mode: "development" | "production";
  readonly [name: string]: string | undefined;
}

declare const environment: Environment;
const optionalValue = environment["CUSTOM_VALUE"];
```

`readonly` and `Readonly<T>` constrain writes through a particular static view. They are shallow and do not freeze the runtime object or remove mutable aliases. Copy, freeze, or encapsulate data when runtime immutability is required. See [Compiler Options](tooling.md).

Use interfaces or aliases for public object contracts according to readability and composition needs. Intersections combine requirements, but duplicate incompatible properties can make a type impossible to construct. Prefer a named union or a clearer domain model when an intersection becomes difficult to explain.

## Unions, intersections, and exhaustiveness

Use a union when a value has one of several alternatives. Add a literal discriminant when callers need to branch safely. Keep each variant's unique data on that variant instead of making every field optional.

```ts
type SaveResult =
  | { kind: "saved"; id: string }
  | { kind: "rejected"; reason: "conflict" | "invalid" };

function message(result: SaveResult): string {
  if (result.kind === "saved") return `Saved ${result.id}`;
  return `Save failed: ${result.reason}`;
}
```

Use intersections to compose independent requirements when their properties agree. An intersection is not object spread and does not resolve conflicting property types. Use a mapped or utility type when transforming an existing shape is more direct.

Built-in utility types such as `Pick`, `Omit`, `Partial`, `Required`, `Readonly`, `Record`, `Exclude`, `Extract`, `Parameters`, `ReturnType`, and `Awaited` are useful for local derivations. Read their result and keep public API types named. `Partial<T>` is shallow and does not mean that a partial value is valid for every operation.

## Functions, callbacks, and variance

Type functions by the relationship callers need. A generic is useful when an input and output preserve a relationship; it adds noise when the type parameter appears only once and no inference benefit results.

```ts
function getProperty<ObjectType, Key extends keyof ObjectType>(
  object: ObjectType,
  key: Key,
): ObjectType[Key] {
  return object[key];
}
```

Use overloads when call shapes differ and each call needs a distinct return type. Keep the implementation signature broad enough to handle every overload. Prefer a union signature when the same return type is valid for all inputs. Overloads can be hard to call through a union value, so test how real callers use them.

Function parameter types affect assignability. Under `strictFunctionTypes`, function properties are checked more safely for parameter variance. Method parameters retain a bivariant compatibility exception for historical reasons. Do not rely on the exception for callback safety; use strict settings and test callback APIs with narrower and wider parameter types.

TypeScript can infer variance from how a generic parameter is used. Explicit `in` and `out` annotations are advanced tools for rare cases, not a way to repair a confusing public API. Read the [Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html) notes before changing variance-sensitive declarations.

`void` callbacks intentionally let callers ignore a return value. A function returning a value can be assigned to a `() => void` callback, but the callback's consumer must not assume it will use that result. For promises, see [Error Handling](error-handling.md).

## Generics and type operators

Add a generic when it captures a reusable relationship and inference can fill it in. Constrain a type parameter only as much as needed. `keyof`, indexed access (`T[K]`), `typeof`, and built-in utility types often express a useful relationship without a custom framework.

Use mapped types to transform properties, conditional types to select based on assignability, and `infer` to extract a component from a matched type. Template-literal types can validate or derive string shapes at compile time. These techniques do not validate runtime strings.

```ts
type Mutable<T> = { -readonly [Key in keyof T]: T[Key] };
type ElementOf<Value> = Value extends readonly (infer Element)[] ? Element : never;
type EventName<Domain extends string> = `${Domain}:${"created" | "deleted"}`;
```

Prefer a direct interface or function over a conditional type when it communicates the same contract. Avoid deep recursive transformations and giant unions in hot public declarations: they can make errors unreadable and increase compiler work. Measure compiler performance before optimizing type complexity.

## Branded types and type-level complexity

Brands can keep semantically different primitives distinct inside a typed program, but they do not validate values and can be bypassed with assertions. Create them only in a constructor or parser that checks the invariant:

```ts
declare const userIdBrand: unique symbol;
type UserId = string & { readonly [userIdBrand]: true };

function parseUserId(value: unknown): UserId {
  if (typeof value !== "string" || value.length === 0) {
    throw new TypeError("Expected a non-empty user ID");
  }
  return value as UserId;
}
```

Keep branded values serializable as their underlying value and revalidate them when they cross an untyped or external boundary. Use an object or class when identity or runtime behavior must also be enforced.

Type-level programming should reduce repeated mistakes, not become a second application language. Name intermediate types, add compile-time examples for public utilities, and choose a simpler representation if diagnostics require readers to mentally execute several recursive conditional types.

## References

- [Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html)
- [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Creating Types from Types](https://www.typescriptlang.org/docs/handbook/2/types-from-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
