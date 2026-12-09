# Validation, Errors, and Resources

## Model expected outcomes in return types

Use `option<'T>` when the only expected alternative is a missing value. Use `Result<'T, 'Error>` when callers can act on an expected failure. Use a domain error union when failures need stable cases or structured data.

```fsharp
type ParseError =
    | EmptyInput
    | InvalidQuantity of input: string
    | QuantityOutOfRange of value: int

let parseQuantity (input: string) : Result<int, ParseError> =
    if System.String.IsNullOrWhiteSpace input then
        Error EmptyInput
    else
        match System.Int32.TryParse input with
        | true, value when value > 0 -> Ok value
        | true, value -> Error (QuantityOutOfRange value)
        | false, _ -> Error (InvalidQuantity input)
```

Keep validation near the boundary where untrusted input enters. Validate ranges, lengths, encodings, and cross-field rules before using data. Do not turn an expected validation failure into an exception if callers can reasonably respond to it.

## Reserve exceptions for exceptional conditions

Exceptions are appropriate for failed I/O, violated runtime assumptions, and .NET APIs that report exceptional failures. Catch exceptions only at a boundary that can add useful context, recover, translate to a stable result, or report a meaningful failure. Catch specific exceptions where possible, preserve cancellation, and avoid silently returning defaults.

- Never swallow an exception without a documented recovery action.
- Avoid broad `try/with` blocks that hide which operation failed.
- Do not convert every exception to `None` or a generic error string.
- Do not log secrets, access tokens, personal data, or full untrusted payloads.
- Include useful identifiers and operation context while keeping diagnostics safe.

## Dispose resources on every path

Use `use` for an `IDisposable` whose lifetime belongs to the binding's scope. Use `use!` inside a computation expression when it supports disposable bindings. Use `try/finally` when cleanup is not expressed by `IDisposable`. Preserve the original failure if cleanup also fails, following the project's resource policy.

```fsharp
open System.IO

let readFirstLine path =
    use reader = new StreamReader(path)
    reader.ReadLine()
```

Do not return a stream or reader after disposing it. For async resource lifetimes, check the selected framework and library's async-disposal contract and keep the lifetime inside the awaited operation.

## Avoid unchecked assumptions

Avoid `Option.get`, `Result.defaultWith` that throws, `failwith`, and unsafe parsing in ordinary input paths. If an invariant is established earlier, encode it in a private constructor or validated type and keep the invariant close to its creation. Treat deserialized data as untrusted until it has passed validation.
