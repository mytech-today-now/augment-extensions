# API design, errors, and safe boundaries

Design types so ordinary operations preserve their invariants. Keep invalid intermediate state private; validate construction or return a result explaining rejection. Use composition for reuse unless a real substitutable interface requires inheritance.

- Pass small copyable values by value, larger read-only objects by const reference, and explicitly modified objects by mutable reference. Use a pointer when absence or reseating is part of the contract. A reference alone cannot guarantee a live referent.
- Apply const correctness to operations and accessors. It documents mutation through that access path; it is neither deep immutability nor synchronization.
- Mark single-argument converting constructors `explicit` unless implicit conversion is intentional. Avoid surprising conversion operators and boolean argument lists. Use `enum class` (C++11) for named alternatives.
- Give a base class a public virtual destructor when clients destroy derived objects through the base. If that operation is forbidden, an appropriate protected nonvirtual destructor can express the restriction. Use `override` and avoid slicing polymorphic values.
- Use overloads when their meaning is consistent. Avoid ambiguity between initializer lists, numeric conversions, and forwarding constructors. Keep stored ownership distinct from transient input views.

Use `optional<T>` (C++17) for meaningful absence without detailed error information, `variant` (C++17) for one of a closed set of alternatives, and `expected<T, E>` (C++23) for an available library's explicit value-or-error interface. None removes the need to define valid states and error handling. The [value example](../examples/values.cpp) returns an optional after validating a positive quantity.

```cpp
// C++17, inside an application with a documented absence policy:
#include <optional>
std::optional<int> positive_quantity(int input) {
    if (input <= 0) return std::nullopt;
    return input;
}
```

## Select and preserve an error policy

Inspect whether the project uses exceptions, explicit results, or a controlled combination. Do not quietly introduce throws into a no-exceptions environment. Explicit results need checked propagation, useful error categories, and resource-owning values just as exception-based code does.

For exceptions, keep failure paths narrow and catch by const reference at a boundary that can recover, translate, or report. Avoid swallowing failures and continuing with corrupt state. Destructors and cleanup must respect their nonthrowing contracts. An exception escaping a `noexcept` function terminates the process; adding `noexcept` to hide an error is incorrect. Catch exceptions inside thread entry points and transport failure explicitly.

Document guarantees for mutating operations:

- Basic guarantee: invariants hold and resources remain owned after failure.
- Strong guarantee: failure leaves the observable state unchanged, often by constructing a replacement and committing with a suitable nonthrowing operation.
- Nonthrowing guarantee: the operation cannot emit an exception under its contract. This does not promise success at external I/O.

## Validate before conversion, allocation, and indexing

Treat sizes, numeric text, network lengths, file contents, and foreign API values as untrusted. Bound resource consumption before allocating or parsing deeply. Check the complete parse, range, and application constraints. Integer `from_chars` (C++17) reports an error code and end pointer; a successful prefix is not necessarily a valid input.

```cpp
// C++11: check BEFORE arithmetic. Unsigned wrap can still violate a contract.
#include <limits>
#include <cstddef>
bool addition_fits(std::size_t a, std::size_t b) {
    return b <= std::numeric_limits<std::size_t>::max() - a;
}
```

Initialize objects before reading them. Avoid unchecked narrowing and comparisons that convert negative signed values to large unsigned values. Validate indices before `operator[]`; `at()` is useful when its exception policy fits. Signed integer overflow, invalid shifts, out-of-bounds access, use after lifetime, uninitialized reads, and data races can cause undefined behavior. Reinterpretation does not bypass alignment, aliasing, lifetime, or representation rules. Do not deserialize by casting arbitrary bytes to an object.

References: [Core Guidelines error handling](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-errors), [integer from_chars contract](https://eel.is/c++draft/charconv.from.chars), and [expected contract](https://eel.is/c++draft/expected).
