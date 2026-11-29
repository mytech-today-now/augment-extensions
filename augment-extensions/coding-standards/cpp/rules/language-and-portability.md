# Language baseline and portability

Establish the project's contract before generating C++. A source suffix or a developer's compiler default is insufficient evidence.

1. Inspect CMake targets or the existing build system, compiler and linker options, toolchain files, CI matrices, and deployment targets.
2. Identify the compiler version, selected standard library and version, platform APIs, architecture, runtime linkage, and ABI requirements. Clang with libstdc++ and Clang with libc++ can have different library support.
3. Check the existing policy for exceptions, RTTI, allocation, warnings, formatting, and third-party dependencies. Preserve those decisions unless the requested change requires revisiting them.
4. Propose a baseline change separately when a needed feature is unavailable. Check both language syntax and library implementation; use feature-test macros and an actual build when availability is conditional.

## Feature map

| Baseline | Facilities to consider when supported | Constraints |
| --- | --- | --- |
| C++11 | RAII with `unique_ptr`, move semantics, `enum class`, `nullptr`, threads, atomics, basic `constexpr` | Older library and platform thread support still need verification |
| C++14 | `make_unique`, generic lambdas, relaxed `constexpr` | `make_unique` is not a C++11 facility |
| C++17 | `optional`, `variant`, `string_view`, structured bindings, `if constexpr`, `scoped_lock`, integer `from_chars` | Views borrow storage; check the deployed library's implementation |
| C++20 | `span`, concepts, ranges, `jthread`, stop tokens, expanded constant evaluation | Library support and cancellation behavior need separate checks |
| C++23 | `expected` and further library improvements | Verify the exact facility; selecting a standard mode alone is insufficient |

These are selected features, not an exhaustive compatibility promise. The examples use C++17 only. Do not introduce C++20 language modules, experimental flags, or a future standard by default. An Augx module is a guidance distribution unit, not a C++ translation-unit mechanism.

Use descriptive names that reflect units, ownership, and domain meaning. Follow the existing casing, indentation, namespace, and file layout. Avoid identifiers reserved to the implementation, including names containing double underscores. Use `nullptr` for null pointers, scoped enums for distinct choices, and explicit widths only where a representation contract needs them.

```cpp
// C++11: distinguish a count from a mode; avoid a boolean with hidden meaning.
enum class ReadMode { text, binary };
struct ReadOptions {
    ReadMode mode = ReadMode::text;
    unsigned int retry_limit = 3;
};
```

Do not assume `long`, pointer size, byte order, plain `char` signedness, text encoding, or filesystem case sensitivity across targets. Use standard integer types and `numeric_limits` where needed, validate serialization widths, and convert platform errors at boundaries. Paths and Unicode text require explicit policies. Do not treat `std::string` as automatic Unicode validation.

Embedded, real-time, game-engine, GPU, and framework projects may restrict allocation, exceptions, RTTI, scheduling, or standard-library use. Apply those constraints only when the project declares them. Describe how an alternative preserves ownership, error propagation, and timing requirements instead of imposing a subsystem-specific rule on general C++.

References: [GCC language modes](https://gcc.gnu.org/projects/cxx-status.html), [Clang feature status](https://clang.llvm.org/cxx_status.html), [MSVC feature tables](https://learn.microsoft.com/en-us/cpp/overview/visual-cpp-language-conformance?view=msvc-170), and [CMake compile features](https://cmake.org/cmake/help/latest/manual/cmake-compile-features.7.html).
