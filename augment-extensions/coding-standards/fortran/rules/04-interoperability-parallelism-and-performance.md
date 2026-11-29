# Interoperability, Parallelism, and Performance

Treat external interfaces and parallel execution as explicit parts of the project's supported configuration. Preserve correct behavior when an optional runtime, directive, or compiler feature is absent.

## Define deliberate C interoperability boundaries

- Use the intrinsic `iso_c_binding` module for C interoperable kinds, pointers, and procedure interfaces. Use `bind(C)` only when the interface must obey C interoperability rules.
- Match each C type and calling convention deliberately. Do not equate default Fortran `integer`, `real`, `logical`, or character data with a C type by assumption.
- Document whether scalar arguments are passed by value or by reference, how arrays are sized, how strings are encoded and terminated, and which side owns memory.
- Keep C-facing procedures small. Convert to project-native types and validate lengths, null pointers, and status values at the boundary.
- Do not expose a compiler's Fortran module ABI as a stable cross-compiler interface. Use a C interoperable API when independently compiled languages or compiler vendors must exchange calls.
- Verify every declaration against the official Fortran interoperability rules and the C header. Compile and run a boundary test with the actual compilers and platform.

## Opt into parallel models only when supported

Use MPI, OpenMP, coarrays, GPU directives, and vendor extensions only when the project explicitly selects the model and its toolchain provides the required support.

- Check compiler options, runtime libraries, launcher requirements, target hardware, and CI coverage before adding parallel syntax or directives.
- Keep a serial or portable path when the project requires one. A directive or compiler option can change the meaning of a region and should be reviewed as code, not treated as decoration.
- Do not assume the presence of an MPI or OpenMP runtime because a compiler is installed. These are separate project dependencies and build choices.
- Use coarrays only when the compiler supports the required coarray features and the application defines image layout, synchronization, and failure behavior.
- Keep GPU offload and vendor-specific features behind a documented configuration that is tested on the relevant device and compiler version.

## Design for safe concurrency

- Identify shared variables, I/O units, module state, random-number generators, caches, and external library calls before introducing threads or images.
- Give mutable state a clear owner. Use synchronization only where the selected programming model defines it, and avoid holding locks across slow I/O or callbacks.
- Verify that called procedures are safe for concurrent use. A pure procedure is constrained by the language, but purity alone does not prove the surrounding program has no races or performance bottlenecks.
- Avoid unsynchronized updates and reductions into shared state. Choose a reduction or private accumulation supported by the selected standard and compiler.
- Test edge cases such as one worker, multiple workers, empty work, and repeated execution. Race detection and runtime checks are compiler- and platform-specific tools, not substitutes for a correct ownership model.
- Document whether numerical results may vary with worker count or execution order. Parallel floating-point reductions can change rounding through a different operation order.

## Use `do concurrent` for iteration semantics, not a speed promise

`do concurrent` expresses iterations that are permitted to execute in an arbitrary order under the language's restrictions. It does not require a processor to run them in parallel.

```fortran
do concurrent (i = 1:size(output))
  output(i) = input(i) * factor
end do
```

- Ensure each iteration is independent according to the selected standard. Do not update a shared accumulator or read another iteration's partially produced value without a supported reduction or synchronization design.
- Check support for locality and reduction features against both the chosen standard and each compiler release. Some compilers accept the base construct while implementing newer clauses differently or incompletely.
- Measure generated behavior and results with the project's actual options. Use OpenMP, MPI, coarrays, or another declared model when the application needs explicit concurrency guarantees.

## Measure performance with representative workloads

- Establish correctness tests and a representative input before optimizing. Profile the whole application to find time and memory costs that matter.
- Measure realistic dimensions, data layout, I/O, compiler options, thread counts, and target hardware. Repeat measurements and record the configuration.
- Prefer clear array operations and algorithms with appropriate complexity before introducing low-level loops, manual storage, or vendor-specific intrinsics.
- Consider array temporaries, strided sections, allocation frequency, and cache locality. Confirm a suspected cost with compiler reports or profiling instead of assuming it exists.
- Keep optimization flags in the build configuration. Re-test numerical tolerances and reproducibility when flags permit reassociation, contraction, vectorization, or relaxed IEEE behavior.
- Avoid presenting one kind, compiler flag, parallel model, or optimization level as suitable for every scientific or general-purpose application.
