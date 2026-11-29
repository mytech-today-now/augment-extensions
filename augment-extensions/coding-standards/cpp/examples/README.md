# Runnable C++17 examples

All `.cpp` files here are complete C++17 programs with no external library dependencies. The build needs CMake 3.20+, a C++17 compiler and standard library (including integer `from_chars`), exceptions, and platform threads. It never downloads dependencies. The header is compiled through `values.cpp`, which includes it first.

## Build and test

From the repository root:

```sh
cmake -S augment-extensions/coding-standards/cpp/examples -B test-artifacts/cpp-examples -DCMAKE_BUILD_TYPE=Release
cmake --build test-artifacts/cpp-examples --config Release
ctest --test-dir test-artifacts/cpp-examples -C Release --output-on-failure
```

Select a suitable generator or developer shell. Multi-configuration generators usually place executables in `Release/`; Windows adds `.exe`.

| Program / input | Expected result | Contract |
| --- | --- | --- |
| `ownership 42` | exit 0, `value=42 releases=1` | Own a bounded parse buffer, parse, release exactly once |
| `ownership invalid` | exit 2, `rejected releases=1` | Reject invalid text and verify cleanup during exception unwinding |
| `ownership 0`, `-1`, `1001`, `42x`, empty text, very large number | exit 2, `rejected releases=1` | Require complete integer input in [1,1000] |
| `ownership` with no argument | exit 2 with usage text | Reject missing arguments before acquiring a resource |
| `values` | exit 0, `quantities=2,3,5 total=10` | Validate a value type, reject invalid quantities, sort and accumulate |
| `concurrency` | exit 0, `result=42 joined=1` | Synchronize a worker and join before referenced state is released |

Unexpected failures exit 1. The bounded owning buffer uses a counting deleter to verify release after normal return and rejection unwinding.

CTest checks exact exit status and output via [check.cmake](check.cmake). Checks survive `NDEBUG` and have 10-second timeouts; they need no sleeps, network, or ambient files.

Optional sanitizer runs use separate build directories:

```sh
cmake -S augment-extensions/coding-standards/cpp/examples -B test-artifacts/cpp-asan -DCMAKE_BUILD_TYPE=Debug -DCPP_SANITIZER=address-undefined
cmake --build test-artifacts/cpp-asan
ctest --test-dir test-artifacts/cpp-asan --output-on-failure
```

Use `-DCPP_SANITIZER=thread` in another directory for ThreadSanitizer on a supported GCC/Clang platform. These options require GNU-style compiler flags; unsupported frontends or names fail configuration. Sanitizer runtime initialization failures do not count as passing tests. See [tooling boundaries](../rules/testing-security-performance.md). Neither sanitizers nor scheduling tests prove freedom from every race or lifetime bug.
