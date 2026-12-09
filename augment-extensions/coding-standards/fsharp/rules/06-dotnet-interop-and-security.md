# .NET Interoperability and Security

## Design explicit .NET boundaries

F# can use ordinary .NET types and APIs. When a type or function is consumed by C#, another .NET language, reflection, or a framework, design and test the compiled contract from that caller's perspective.

- Use public .NET-friendly type names, method shapes, and accessibility.
- Prefer explicit interfaces or classes when a framework expects them.
- Keep F#-specific functions and union types where they make the F# API clearer, and document how other languages consume them.
- Decide how F# `option`, `Result`, discriminated unions, tuples, nulls, and exceptions map across the boundary.
- Avoid exposing compiler-generated details as a stable contract without inspecting the public metadata.
- Use signature files when the library needs a deliberately constrained API.

F# types are non-null by default in F# source, but .NET callers and deserialization can still pass null where the API permits it. Validate interop inputs at public boundaries. Do not use `[<AllowNullLiteral>]` broadly as a substitute for a clear nullability contract.

## Validate and serialize untrusted data safely

- Parse with explicit culture and number styles when text is part of a protocol or file format.
- Use ordinal comparisons for protocol identifiers and case-insensitive identifiers only where the format says to do so.
- Canonicalize and constrain filesystem paths before access; reject traversal and unexpected roots.
- Set safe serializer options explicitly for polymorphism, type handling, size limits, and unknown fields.
- Avoid insecure deserialization, shell construction from untrusted strings, and predictable temporary-file names.
- Keep secrets out of source, logs, exception messages, and test fixtures.

Use invariant culture for machine-readable numeric strings. Use the consuming application's culture policy for user-facing text. Do not let a host machine's locale silently change a protocol or persisted value.

```fsharp
open System.Globalization

let parsePort (text: string) =
    match Int32.TryParse(text, NumberStyles.None, CultureInfo.InvariantCulture) with
    | true, port when port >= 1 && port <= 65535 -> Ok port
    | _ -> Error "Port must be an integer between 1 and 65535."
```

Return validation errors as values for expected input failures. Keep unexpected I/O and infrastructure failures at an explicit exception boundary.

## Keep dependencies and capabilities deliberate

Review the source, support policy, transitive dependency graph, license, and update process before adding NuGet packages. Prefer platform APIs already in the target framework when they meet the need. Treat reflection, native interop, dynamic code, and file or network access as explicit capabilities with narrow boundaries.

## Common interoperability failures

- Assuming an F# record or union has the same ergonomics as a C# record or enum.
- Treating `option` as identical to nullable references in every consumer language.
- Hiding cancellation or exceptions during task conversion.
- Relying on current culture when parsing machine data.
- Serializing an internal representation as a long-term wire contract without versioning it.
