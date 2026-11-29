# Testing, Tooling, and Documentation

Test behavior with the project's real compiler and supported configurations. Treat build systems, compilers, formatters, and analyzers as options unless the project already requires them.

## Test contracts and behavior

- Add unit tests for public procedures, valid and invalid inputs, zero-sized arrays, non-unit bounds, allocation behavior, and documented error results.
- Add integration tests for file formats, external libraries, C interfaces, and parallel runtimes at their actual boundaries.
- For numerical results, test invariants and reference cases with tolerances chosen from the problem's scale and error budget. Include cancellation, large and small magnitudes, and range boundaries where they matter.
- Test error paths for missing files, malformed input, short or extra records, allocation failure where it can be induced, and close or write failures when the platform permits.
- Use deterministic fixtures and explicit random seeds when tests depend on generated data. Keep expected units and coordinate conventions visible.
- Keep tests portable across supported compilers. Isolate a compiler-specific behavior test and label the compiler and version it requires.

## Discover and record the actual toolchain

- Find the project's compiler executable and version, selected standard, source form, linker flags, preprocessing rules, external modules, and CI matrix before compiling new code.
- Use the existing build entry point and wrapper first. Do not introduce a new build system just to build one source file.
- `fpm`, CMake, Make, GNU Fortran, Intel Fortran, LLVM Flang, NVIDIA Fortran, and other vendor compilers are possible choices. The project decides which are supported.
- Keep compiler-specific command-line options conditional on that compiler. For GNU Fortran, warning and runtime-check flags can help during development; use its current manual to verify names and behavior.
- Use formatting, language-server, and static-analysis tools when the project already supports them or has chosen them. Do not assume that a formatter's style is a Fortran language requirement.

For example, this is a GNU Fortran development command, not a portable language requirement. Replace the source path with files from the consuming project:

```bash
gfortran -std=f2008 -Wall -Wextra -Wimplicit-interface -fcheck=all src/example.f90 -o example
```

## Use compiler diagnostics deliberately

- Enable warnings and interface diagnostics that are available in the project's compiler matrix. Review new warnings rather than globally suppressing them.
- Use bounds, allocation, pointer, and runtime checks in development or test configurations when the compiler provides them.
- Separate portability flags from optimization flags. Confirm a strict standard mode does not reject a project-required extension before changing a shared build.
- Record compiler version and relevant flags for performance and numerical regression results.
- Do not claim a program conforms to a standard merely because one compiler accepted it. Build and test with the project's configured standard mode and compilers.

## Make builds reproducible

- Pin or document compiler toolchains and external dependencies according to project practice.
- Avoid hidden dependence on compiler defaults, environment variables, working directories, or untracked module files.
- Keep generated `.mod` files and objects in an isolated build directory. They are compiler-specific build outputs and should not be treated as portable source artifacts.
- Keep build options and test commands in the project's existing configuration so CI and developers exercise the same baseline.

## Document the public contract

Document what a procedure computes, units, valid ranges, array bounds and shape, precision assumptions, allocation ownership, error reporting, and external side effects.

- Explain non-obvious numerical choices, tolerance policy, physical constants, and data provenance.
- Document compiler extensions and build flags next to the configuration that enables them.
- State supported compilers and standards based on tested CI configurations. Do not infer support from a dependency's marketing claim or another compiler's results.
- Keep examples small and runnable with the commands the project actually supports. Label optional tools and compiler-specific flags.
