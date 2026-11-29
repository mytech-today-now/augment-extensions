# Ownership and lifetime

Make each resource's owner visible. RAII binds cleanup to object lifetime and applies to memory, files, locks, sockets, and other handles. Destruction handles normal scope exit and exception unwinding, but does not promise cleanup after process termination or a crash.

- Prefer values and standard resource-owning types. Acquire a resource directly into its owner so intermediate failures cannot leak it.
- Use `unique_ptr` for exclusive dynamic ownership when indirection is needed. `make_unique` requires C++14; C++11 can construct a `unique_ptr` directly from the allocation expression.
- Use `shared_ptr` only for a demonstrated shared-lifetime requirement. Document the ownership graph and use `weak_ptr` to break cycles or observe expiring shared state. Reference-count synchronization does not synchronize the pointee.
- Treat raw pointers, references, iterators, `string_view`, and `span` as borrows unless a legacy API explicitly transfers ownership. State whether null is valid and what invalidates the borrow.
- Pair non-memory resources with the correct cleanup function, including allocator and runtime boundaries. Destructors should not throw; expose explicit operations for reportable close/flush errors.

```cpp
// C++11: fclose runs on scope exit, including exception unwinding.
#include <cstdio>
#include <memory>
using File = std::unique_ptr<std::FILE, decltype(&std::fclose)>;
// Inside a function:
// File file(std::fopen(path, "rb"), &std::fclose);
// if (!file) { report_open_failure(); }
```

The complete [ownership example](../examples/ownership.cpp) owns a bounded parse buffer with a nonthrowing deleter and checks its release count after success and rejection. Rule sketches are illustrations, not executable targets.

## Special members and transfer

Prefer the Rule of Zero: compose resource-owning members and let the compiler generate copy/move/destruction. For a custom resource wrapper, consider all five special members together. Delete copying for exclusive ownership, release the previous resource during move assignment, handle self-move according to the type's documented contract, and leave the source valid for destruction and reassignment. Do not add custom special members merely to log calls.

Mark a move operation `noexcept` only when every operation it performs meets that promise. Containers may select copying when a potentially throwing move would weaken their guarantee. `std::move` is a cast enabling overload selection, not a resource transfer by itself. Do not move from a value that remains needed; returning a named local ordinarily allows copy elision or implicit move without an explicit cast.

## Borrowed storage

`string_view` (C++17) describes characters without owning them or guaranteeing a terminating null. `span` (C++20) describes contiguous elements without extending their lifetime; it does not provide universal checked indexing. Validate sizes before indexing and use project-approved checked access when appropriate.

```cpp
// C++17: the view is valid only while owner lives and its storage stays valid.
#include <string>
#include <string_view>
std::string owner = "request";
std::string_view borrowed(owner);
// Copy into std::string before retaining text past the owner's lifetime.
```

Returning a view into a local string, storing a view of a temporary, capturing a reference in a deferred callback, or keeping an iterator across invalidating mutation can all dangle. Avoid APIs that return references into temporaries. A const reference can extend certain temporary lifetimes in specific initialization contexts; it does not make an arbitrary stored or returned borrow safe. For queued or asynchronous work, move an owning value into the operation or establish a clear joined lifetime.

References: [Core Guidelines resource rules](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-resource), [object lifetime in the working draft](https://eel.is/c++draft/basic.life), and [string view overview](https://eel.is/c++draft/string.view.template).
