# Standard library and generic programming

Choose a standard facility when its semantics, baseline, complexity, and allocation behavior fit. A handwritten replacement creates additional correctness and maintenance obligations. Measure when the choice affects a demonstrated bottleneck.

- `vector` offers contiguous storage and efficient traversal, but growth can invalidate references and iterators. Reserve a credible bound when useful; repeated exact-size reserves can destroy amortized growth.
- `array` expresses fixed size; `deque` and node-based containers have different invalidation, allocation, and locality tradeoffs. Read each operation's guarantee rather than treating one container as universally best.
- Ordered associative containers support ordered traversal. Unordered containers have hashing costs, rehash invalidation, and possible worst-case behavior. Plan for adversarial keys where relevant.
- Strings own bytes. A view borrows them. State encoding, maximum size, and ownership separately. Avoid redundant copies only after ensuring lifetime safety.
- Match the algorithm to the needed result and preconditions. Sorting changes order; binary search requires a corresponding sorted range; comparators must meet ordering requirements.

```cpp
// C++11: compute a filtered result without invalidating the input's iterators.
#include <algorithm>
#include <iterator>
#include <vector>
std::vector<int> nonnegative(const std::vector<int>& input) {
    std::vector<int> result;
    std::copy_if(input.begin(), input.end(), std::back_inserter(result),
                 [](int value) { return value >= 0; });
    return result;
}
```

Use an accumulation type that can represent intermediate results and validate bounds where input controls them. In C++17, the erase-remove idiom removes elements from a sequence; `remove_if` alone only rearranges its logical range. C++20 ranges can express intent and avoid some iterator-pair mistakes, but lazy views may retain borrows and invalidate when underlying storage changes. A pipeline does not establish ownership or eliminate algorithmic cost. Standard parallel execution policies have additional exception and execution constraints; do not add them as a cosmetic optimization.

## Templates proportional to the problem

Start with a clear concrete interface. Introduce a template when real callers need the variation, not for hypothetical reuse. Keep template definitions visible where instantiated, usually in self-contained headers, unless the project intentionally uses explicit instantiation.

- C++11 type traits and `static_assert` can communicate requirements. C++14 adds variable templates and relaxed constant evaluation. C++17 adds `if constexpr` for compile-time branch selection.
- C++20 concepts can express supported operations and improve diagnostics. Constraints should model semantics and useful overload ordering, not merely list incidental implementation expressions.
- Use `constexpr` when constant evaluation is meaningful. A constexpr function can also execute at runtime; the keyword alone is not a performance guarantee. C++20 `consteval` has a different immediate-evaluation contract.
- Forward only in a genuine deduced forwarding-reference context. Use `std::forward<T>(value)` to preserve the caller's category; use `std::move` for deliberate consumption. Repeatedly forwarding a consumable argument can use it after a move.
- Prefer a readable diagnostic at the public boundary over deep substitution failures or template metaprogramming without a demonstrated need.

```cpp
// C++20 illustration only, outside the C++17 example build.
#include <concepts>
template<std::integral T>
constexpr bool is_even(T value) noexcept { return value % 2 == 0; }
```

Check feature-test macros and the exact compiler/library support before adopting concepts or ranges. Do not copy the C++20 illustration into a C++17 target.

References: [standard algorithms](https://eel.is/c++draft/algorithms), [container requirements](https://eel.is/c++draft/container.requirements), [template constraints](https://eel.is/c++draft/temp.constr), and [libc++ implementation status](https://libcxx.llvm.org/Status/).
