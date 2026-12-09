# Functional Design and Types

## Make domain states explicit

Use records for related named data and discriminated unions for alternatives that have distinct meanings. Prefer a type that rules out invalid combinations over a collection of loosely related booleans and strings. Use pattern matching to handle each known case and keep matches exhaustive.

```fsharp
type PaymentState =
    | Pending
    | Authorized of transactionId: string
    | Declined of reason: string

let describe state =
    match state with
    | Pending -> "waiting"
    | Authorized transactionId -> "authorized: " + transactionId
    | Declined reason -> "declined: " + reason
```

Give public record fields and union cases names that explain their meaning. Use single-case unions for values that must not be confused, such as meters and seconds, only when the boundary benefit justifies the added conversion code. Avoid exporting implementation types solely because they are convenient internally.

## Use inference with clear boundaries

Let F# infer local types when the code remains clear. Add annotations at public functions, .NET interop boundaries, overloaded method calls, and complex generic code when they improve the contract or resolve ambiguity. Use signatures (`.fsi`) when the project needs to make a library's public surface explicit or hide representations that may evolve.

```fsharp
let normalizeSku (value: string) : string =
    value.Trim().ToUpperInvariant()
```

Do not annotate every local binding mechanically. Name generic parameters by their role when known, and add constraints only when the implementation requires them. Avoid broad structural equality or comparison for domain values if identity or ordering should have a domain-specific meaning.

## Choose functions, modules, and .NET objects for the caller

Use pure functions and modules for transformations and reusable operations. Use .NET classes, interfaces, delegates, events, and mutable objects where a framework or consumer contract expects object-oriented behavior, identity, callbacks, or lifecycle methods. Do not force a functional API shape across an established .NET interface.

- Keep pure calculations separate from I/O and environment access.
- Pass required dependencies and values as parameters rather than reading global mutable state.
- Use `option` or `Result` in F# APIs to make absence or expected failure explicit.
- At .NET boundaries, define how null, exceptions, task cancellation, and mutable collections are represented.
- Expose the smallest stable API that supports intended consumers.

## Avoid brittle partial operations

Prefer pattern matching, `Option` and `Result` functions, and validated constructors over `Option.get`, `List.head`, unchecked casts, or indexing without a proven bound. Keep the successful and failure paths visible in the type or return value.
