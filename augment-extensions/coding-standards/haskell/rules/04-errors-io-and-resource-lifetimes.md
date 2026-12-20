# Errors, IO, and Resource Lifetimes

## Represent expected outcomes in types

- Use `Maybe` when a value may legitimately be absent and callers do not need a reason.
- Use `Either e a` when callers must distinguish expected failure cases. Give `e` a domain type when consumers need reliable matching or recovery.
- When several independent fields must all be validated and every error should be reported, use a validation abstraction selected by the project. Applicative validation can accumulate errors; `Either` normally stops at the first failure. Do not claim both semantics from one type without implementing them.
- Parse untrusted text with total parsing functions such as `readMaybe`, then validate the parsed value. Do not use partial `read` for external input.
- Include enough context in errors to help a user or operator correct the problem. Avoid returning secrets, tokens, personal data, or internal stack details to an untrusted caller.

## Keep IO at the edge

- Make filesystem, environment, process, time, network, and logging dependencies visible in function types or small effect interfaces.
- Separate decoding and validation from reading. A pure parser that accepts bytes or text can be tested without creating temporary files or mocking the operating system.
- Catch exceptions at the boundary that can recover, translate, or report them. Handle expected domain failures with values rather than using exceptions as routine control flow.
- Catch only exceptions the current operation can address. Broad catches can hide programmer errors, asynchronous cancellation, and failures that should stop the process.
- Be explicit about lazy versus strict file IO and buffering. Close or scope handles before returning long-lived values that could retain them.

## Own resources safely

- Use bracketed acquisition and release, or the project's resource-management library, for handles, locks, temporary directories, and other resources that must be released when work succeeds, fails, or is cancelled.
- Keep the acquisition and cleanup responsibilities adjacent. Avoid manual cleanup that runs only on the success path.
- Do not perform long or blocking work inside a masked exception region. Keep masking narrow and follow the GHC or library documentation for cancellation-safe patterns.
- Specify who owns a resource and whether a returned value remains valid after the resource scope ends.

## Avoid partial boundaries

- Validate invariants when data enters the domain and retain the validated type internally.
- Keep `error`, unchecked indexing, and partial pattern matches out of ordinary input paths. If a precondition is impossible by construction, encode that invariant or place the assertion close to the proof and explain it.
- Include tests for absent values, malformed input, boundary values, cleanup after exceptions, and cancellation where these apply.

## References

See [sources.md](../sources.md) for the Haskell 2010 IO definitions and GHC documentation for runtime exceptions and resource behavior. Library-specific validation and resource abstractions must be checked against their own versioned documentation.
