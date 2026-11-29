# Testing, tooling, security, and performance

Test public behavior and failure contracts. Compilation checks syntax and types but does not establish cleanup, input rejection, shutdown, or correct results. Tests need observable failures in every configuration, including builds defining `NDEBUG`.

1. Cover representative valid input, boundaries, malformed input, and resource limits. Check error categories and state preservation, not just that an operation failed.
2. Verify RAII cleanup on the documented error path. Test ownership transfers and invalidation-sensitive behavior where the API exposes them.
3. Give concurrent tests a deterministic protocol and an outer timeout. Do not use sleeps as evidence of readiness. Repeat or stress checks when useful, but reason separately about synchronization and lifetime.
4. Reuse an existing test framework. A small standalone example can use explicit checks and nonzero returns instead of adding a framework dependency.

```cpp
// Checks remain active with NDEBUG. Do not replace this with assert alone.
#include <iostream>
int main() {
    const int actual = 2 + 2;
    if (actual != 4) {
        std::cerr << "unexpected result\n";
        return 1;
    }
    return 0;
}
```

## Tools with honest boundaries

Follow the existing `clang-format` configuration; avoid unrelated formatting churn. Run `clang-tidy` with the actual compilation database, target flags, and project's selected checks. A missing tool is an unavailable check, not proof that the code is clean. Linking this guidance does not run either tool.

AddressSanitizer can find classes of memory errors; UndefinedBehaviorSanitizer instruments selected undefined operations. ThreadSanitizer detects many data races but has platform/runtime limitations and is run separately from AddressSanitizer. Validate support for the compiler, target, runtime, and build configuration. MSVC AddressSanitizer support differs from LLVM/GCC combinations; do not copy Linux flags into MSVC. Sanitizers need exercised paths and do not prove the absence of all defects or malicious behavior.

The example CMake project accepts `CPP_SANITIZER=address-undefined` or `CPP_SANITIZER=thread` for GNU-style GCC/Clang frontends. Unsupported choices fail configuration rather than silently dropping checks. Its default is `none`. A runtime that cannot initialize a sanitizer is a failed environment check, not a successful application run.

For parsers and decoders, fuzz a bounded, deterministic entry point with sanitizers when supported. Seed invalid, empty, truncated, extreme-length, and encoding edge cases. Limit memory and work per input. Fuzzing complements specified boundary tests; it does not replace them or establish complete input coverage.

## Security and measurement

- Reject oversized lengths before multiplication, allocation, or recursion. Avoid command construction from untrusted text and use reviewed process APIs when needed.
- Never interpret raw serialized bytes as live C++ objects. Validate ranges, encodings, object state, and protocol semantics independently of parsing syntax.
- Keep secrets out of logs, examples, committed fixtures, and generated build metadata. Use maintained cryptographic libraries rather than designing primitives.
- Profile representative optimized builds before changing algorithms, allocation, layout, or synchronization. Distinguish CPU time, elapsed time, throughput, tail latency, and memory consumption.
- Make benchmarks reproducible: record compiler/library versions, flags, CPU, workload, warmup, repetitions, and variability. Consume results so optimization cannot erase the work. Avoid treating a microbenchmark as production evidence.

References: [clang-format](https://clang.llvm.org/docs/ClangFormat.html), [clang-tidy](https://clang.llvm.org/extra/clang-tidy/), [AddressSanitizer](https://clang.llvm.org/docs/AddressSanitizer.html), [UndefinedBehaviorSanitizer](https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html), [ThreadSanitizer](https://clang.llvm.org/docs/ThreadSanitizer.html), and [libFuzzer](https://llvm.org/docs/LibFuzzer.html).
