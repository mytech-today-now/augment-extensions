# Errors and safety

## Make failure part of the contract

- Return `Option<T>` when a lookup may have no value and no further explanation is needed. Return `Result<T, E>` when callers need a reason or recovery choice.
- Define error types that preserve actionable context. Keep lower-level errors as sources when wrapping them, and avoid returning opaque strings when callers need to branch on error kinds.
- Use `?` to propagate failures when the current function cannot recover. Handle an error where the program has enough context to retry, translate, report, or stop safely.
- Validate untrusted input at the boundary before using it in paths, queries, parsers, FFI, or state changes. Validate range, encoding, ownership, and resource limits as applicable.
- Do not discard an error with `let _ =`, convert it to success, or replace it with an empty default unless that is the documented behavior and the choice is visible to callers.

## Keep panic boundaries deliberate

- Avoid panics in reusable library paths for invalid input, unavailable resources, or expected operational failures. Return a typed error or represent optional state instead.
- Reserve `panic!`, `unreachable!`, and unchecked indexing for a violated internal invariant that cannot be recovered from. Document externally observable panic conditions in public APIs.
- Avoid `unwrap` and `expect` in production paths. In tests, examples, and one-time setup code, use them only when the value is demonstrably fixed and failure is the intended test signal.
- Do not catch panics as a substitute for a normal error contract. If a process boundary intentionally contains a panic, document the boundary and its effect on state.

## Minimize unsafe Rust

Safe Rust is the default. Do not add `unsafe` to ordinary code as a speculative performance optimization. First measure, inspect compiler output if appropriate, and consider a safe abstraction.

When unsafe code is necessary:

1. State the exact invariant that makes each operation safe in a nearby `// SAFETY:` comment.
2. Keep each `unsafe` block as small as practical and separate independent obligations.
3. Document caller obligations in a public unsafe function's `# Safety` section.
4. Check pointer validity, alignment, initialization, aliasing, lifetimes, thread safety, and FFI layout as relevant.
5. Keep unsafe implementations of `Send` or `Sync` narrowly scoped and justify every invariant they promise.
6. Add tests for safe observable behavior and use tools such as Miri only when already available and appropriate.

An unsafe block is an assertion that its requirements have been met. The [Rust Reference](https://doc.rust-lang.org/reference/unsafe-keyword.html) describes these obligations. Do not treat a passing test as proof that undefined behavior is absent.
