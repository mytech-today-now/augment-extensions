# Organization, interoperability, and builds

Headers are interfaces. Keep them self-contained, include what they use, and follow the project's include order and naming. Use portable include guards, or `#pragma once` when the project has established and verified that policy. Avoid `using namespace` directives in public headers and avoid macros for typed constants or ordinary functions.

- Separate declarations from non-template implementation where useful. Compile an implementation's own header first to expose missing includes.
- Obey the One Definition Rule. Non-inline function and variable definitions normally belong in one translation unit. Templates and inline definitions need consistent definitions across translation units. C++17 inline variables can support header definitions when appropriate.
- Use namespaces for project and library boundaries. Prefer internal linkage for implementation-only helpers rather than exporting accidental symbols.
- Treat `.h` as ambiguous. Check its consumers and build language; `.hpp`, `.hh`, `.hxx`, `.cpp`, `.cc`, and `.cxx` are conventions, not language semantics. Preserve case-sensitive `.C` versus `.c` behavior.

```cpp
// C++11: a small, self-contained header illustration.
#ifndef EXAMPLE_RETRY_POLICY_HPP
#define EXAMPLE_RETRY_POLICY_HPP
#include <cstddef>
namespace example {
struct RetryPolicy { std::size_t limit = 3; };
}
#endif
```

## C and binary boundaries

Use a C-compatible interface for C consumers: compatible scalar/struct types or opaque handles with explicit create/destroy operations. Guard `extern "C"` declarations with `#ifdef __cplusplus` in shared headers. Linkage specification changes language linkage, not arbitrary C++ source into C. Do not expose templates, exceptions, standard-library containers, or C++ references through a C API.

Catch and translate exceptions before crossing a C callback, foreign runtime, or ABI boundary that cannot handle them. Pair allocation and destruction in the correct runtime/library. Document encoding, structure layout, ownership, and error conventions. Standard-library ABI, compiler flags, runtime linkage, visibility, and packing can break binary compatibility even when source compiles. Test actual supported combinations rather than inferring ABI stability from the language standard.

## Build from targets and declared requirements

Reuse the project's build system. For CMake, attach usage requirements to the target that needs them, marking `PRIVATE`, `PUBLIC`, or `INTERFACE` according to consumers' needs. Avoid directory-wide include paths, compiler flags, and link settings that spill into unrelated targets.

```cmake
# Illustration for an existing target; no dependency downloads.
target_compile_features(example PRIVATE cxx_std_17)
set_target_properties(example PROPERTIES
  CXX_STANDARD 17 CXX_STANDARD_REQUIRED YES CXX_EXTENSIONS NO)
```

`CXX_STANDARD_REQUIRED` prevents standard-level decay. A compile feature requests a minimum capability, not proof that every library facility is implemented. Verify the actual command line and target compiler. Use generator-supported `CMAKE_EXPORT_COMPILE_COMMANDS` for tools that consume a compilation database. Multi-configuration generators also require selecting a configuration when building and testing.

- Start with the project's warning policy. GCC/Clang commonly use `-Wall -Wextra -Wpedantic`; MSVC commonly uses `/W4` and `/permissive-`. Select flags for the compiler frontend instead of assuming every compiler accepts GNU options.
- Fix diagnostics in owned code. Do not globally disable warnings to suppress a local defect or third-party header warning. Promote warnings to errors according to supported compiler policy.
- Preserve existing Conan/vcpkg manifests, lockfiles, triplets, profiles, and integration paths. Do not mandate either manager or run dependency downloads during ordinary validation.
- Pin toolchain and dependency inputs according to repository policy. Keep build outputs separate from source. Avoid host-specific absolute paths in committed configuration.
- Validate Windows, Linux, and macOS requirements separately: path handling, filesystem semantics, linking, runtime libraries, available sanitizers, and platform APIs differ.

References: [CMake compile features](https://cmake.org/cmake/help/latest/manual/cmake-compile-features.7.html), [CXX_STANDARD](https://cmake.org/cmake/help/latest/prop_tgt/CXX_STANDARD.html), [target compile options](https://cmake.org/cmake/help/latest/command/target_compile_options.html), and [One Definition Rule](https://eel.is/c++draft/basic.def.odr).
