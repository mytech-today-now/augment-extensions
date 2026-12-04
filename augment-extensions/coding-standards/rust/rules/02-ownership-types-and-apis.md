# Ownership, types, and APIs

## Make ownership visible

- Pass an owned value when the callee must retain or transform ownership. Borrow with `&T` for read-only access and `&mut T` for exclusive temporary mutation.
- Return owned data when it must outlive an input borrow. Use explicit lifetimes only to express real relationships between input and output references; do not add bounds to silence a design problem.
- Use `Copy` only for small values whose duplication is unsurprising. Treat `Clone` as a potentially meaningful operation, especially for allocations or reference-counted state.
- Prefer clear ownership flow over shared ownership. Use `Rc` or `Arc` when multiple owners are part of the design, and add interior mutability only where the access pattern needs it.
- Borrow at API boundaries when callers should retain their values. Choose accepted parameter types intentionally, such as `&str` for text that is only read or `String` when ownership is stored.

## Model valid states with types

- Use structs and newtypes to enforce invariants and distinguish values that share a primitive representation.
- Use enums for a closed set of alternatives and match exhaustively. Keep wildcard arms out of versioned public enums when new variants must remain visible to consumers.
- Use `Option<T>` to represent absence and `Result<T, E>` to represent a fallible operation. Do not encode either state with sentinel values.
- Use generics and trait bounds when behavior is shared across types. Use trait objects when runtime selection or an open-ended implementation set is required. Avoid abstraction that has no current caller.
- Prefer iterators and standard collection APIs when they make ownership and transformation steps clear. Do not collect into an intermediate `Vec` without a need for ownership, reuse, or indexing.

## Keep APIs small and intentional

- Keep items private by default. Expose `pub` only when downstream crates need the item; use narrower visibility such as `pub(crate)` for internal sharing.
- Separate implementation details from stable public interfaces. Document public functions, types, error cases, panic conditions, and safety obligations where relevant.
- Treat public signatures, trait implementations, feature flags, and enum variants as compatibility commitments. Check downstream callers before changing them.
- Follow Rust naming conventions: `UpperCamelCase` for types and traits, `snake_case` for functions and modules, and `SCREAMING_SNAKE_CASE` for constants and statics.
- Make conversions explicit when they can fail or lose information. Implement standard conversion traits only when the conversion is unsurprising and coherent with existing API behavior.

For API design and documentation, consult the [Rust API Guidelines](https://rust-lang.github.io/api-guidelines/) alongside the consuming project's compatibility policy.
