# TypeScript Functions, Objects, Classes, and Module Boundaries

TypeScript supports several ways to describe and organize JavaScript behavior. Select the smallest construct that makes runtime behavior and the public contract clear. This module does not prescribe a framework or architecture style.

## Contents

- [Functions and callbacks](#functions-and-callbacks)
- [Objects, interfaces, and type aliases](#objects-interfaces-and-type-aliases)
- [Classes and runtime behavior](#classes-and-runtime-behavior)
- [Modules and public APIs](#modules-and-public-apis)
- [Boundaries and dependency direction](#boundaries-and-dependency-direction)

## Functions and callbacks

Use a function when behavior is a stateless operation or a small transformation. Give inputs and outputs meaningful names and make side effects visible in the function's contract. Inferred local types are usually sufficient; annotate exported APIs when the declaration helps consumers or protects an important return contract.

A callback type describes how a caller may invoke a function. State whether the callback may run synchronously or asynchronously, whether it can run more than once, whether it receives mutable data, and whether the caller awaits its result.

```ts
type Change = { readonly id: string };

type ChangeHandler = (change: Readonly<Change>) => void;
type AsyncChangeHandler = (change: Readonly<Change>) => Promise<void>;
```

A callback typed as returning void does not promise that its implementation returns no value. Callers should not depend on a callback's return value. Do not accidentally pass an async callback to an API that ignores returned promises.

A Promise<T> describes an eventual fulfillment value. It does not make an operation lazy, cancelable, or safe to run concurrently. Document ordering, cancellation, timeout, and retry behavior separately where callers depend on it. See [Error Handling](error-handling.md).

## Objects, interfaces, and type aliases

Use object types to describe data crossing a function or module boundary. Keep required facts required, distinguish absence from explicit undefined when the project enables exactOptionalPropertyTypes, and choose readonly based on the mutation contract. These modifiers are static and do not deeply freeze a runtime value.

Use interface when an object contract benefits from extension or declaration merging in the intended scope. Use type for unions, intersections, primitives, tuples, and computed types. Either can describe many object shapes. The compiler checks them structurally, so neither creates runtime validation or nominal identity.

Keep related state together when it must change atomically. A discriminated union is often clearer than one object with many optional properties representing several mutually exclusive states. See [Type Patterns](type-patterns.md).

## Classes and runtime behavior

A class creates a runtime constructor and prototype behavior. Use one when instances have identity, lifecycle, encapsulated mutable state, or a behavior contract that is clearer than standalone functions. Do not create a class solely to namespace functions or simulate a static type.

TypeScript private and protected access modifiers are primarily compile-time restrictions. ECMAScript #private fields enforce private access at runtime. Both have compatibility and inheritance tradeoffs; follow the target runtime and public API requirements.

An interface and a type alias are erased. An implements clause checks a class declaration at compile time but does not install the interface, validate constructor arguments at runtime, or guarantee that JavaScript callers follow it. Validate values at trust boundaries.

Use override when a subclass intentionally replaces a base member and the project enables noImplicitOverride. Keep inheritance shallow enough that the behavior is visible. Prefer composition when it avoids a fragile base-class contract.

## Modules and public APIs

Use ECMAScript import and export syntax for module boundaries unless an existing runtime requires another form. A TypeScript file with imports or exports is a module; otherwise declarations can enter script or global scope depending on project configuration. Keep ambient declarations and global augmentations intentional and narrowly scoped.

Export only the types and values consumers need. Public types are versioned API: changing a property from optional to required, narrowing accepted values, renaming a union member, or changing a callback parameter can break consumers even if runtime JavaScript still executes.

Prefer small composable contracts over a single type that attempts to model every future use. Add a generic only when it preserves a real relationship. Document runtime guarantees that types cannot enforce, including validation, authorization, ordering, and resource ownership.

## Boundaries and dependency direction

Group files around the product's actual domain and maintenance needs. Feature folders, layer folders, packages, and a single small source directory are all valid. Choose boundaries that isolate changes and clarify imports rather than adopting a diagram or pattern by default.

Interfaces can help separate a core from a concrete adapter when the boundary is real, tests need substitution, or multiple implementations exist. Avoid adding dependency-injection containers or abstract repositories when a constructor parameter and a small function are enough.

Keep data conversion at explicit edges: parse external data into an internal representation, and map internal values into response or persistence shapes. This avoids treating a compile-time interface as if it performed runtime conversion.

## References

- [Object Types](https://www.typescriptlang.org/docs/handbook/2/objects.html)
- [More on Functions](https://www.typescriptlang.org/docs/handbook/2/functions.html)
- [Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html)
- [Modules](https://www.typescriptlang.org/docs/handbook/2/modules.html)
- [Declaration Merging](https://www.typescriptlang.org/docs/handbook/declaration-merging.html)
