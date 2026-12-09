# Portable Assembly Engineering Principles

## Purpose

These practices apply across Assembly languages and processors. They do not prescribe a register name, directive, instruction, section syntax, ABI, or object format. Apply the consuming project's architecture and assembler manuals for those details.

## State the target before reviewing source

For each assembly unit, record:

- Processor architecture and supported instruction-set baseline.
- Assembler and syntax dialect, including relevant mode and feature flags.
- Object format, operating system, execution environment, and ABI.
- Compiler, assembler, linker, and target options used to build it.
- Whether the code runs as user space, kernel code, firmware, a boot stage, or another privileged environment.

Use a short build note rather than relying on a filename or local assembler default:

```text
Architecture: x86-64 long mode
Assembler and syntax: NASM Intel syntax
Object format and OS: ELF64, Linux user space
ABI: System V AMD64 psABI
CPU baseline: project-defined x86-64 feature set
```

Treat these as a single target contract. A filename suffix or an instruction that looks familiar does not establish all of them. Ask for missing build context before changing calling conventions, data layout, or instruction selection.

## Define every boundary as a contract

For every callable routine, document inputs, outputs, clobbered state, preserved state, memory preconditions, error behavior, and whether the function may call other routines. Define integer signedness and overflow explicitly. Name the owner of each buffer and state whether ranges may overlap.

Good contract:

> Reads exactly `count` unsigned 64-bit elements from `values`. `values` must name a readable range of that length unless `count` is zero. Returns the sum modulo 2^64. Does not modify memory or preserve any additional state beyond the declared ABI.

Weak contract:

> Sums an array.

Prefer a C or higher-level wrapper when the boundary can be expressed more clearly there. A short wrapper can centralize validation, lifetime management, feature detection, and error conversion.

## Make platform assumptions visible

Do not infer a calling convention, stack layout, symbol decoration, structure layout, thread-local model, exception behavior, or system call interface from the processor family alone. An ISA defines instruction behavior. An ABI and platform define how compiled components cooperate.

Use the project's compiler to confirm symbol names and layouts. Use platform-specific assembly only behind a narrow interface, and keep other implementations separate. Do not copy a build directive or linker option from one operating system into another without checking the target toolchain.

## Keep state changes auditable

Use small routines with explicit entry and exit conditions. Keep register lifetimes short, branch conditions close to the instruction that sets their flags, and mutable global state rare. Document any state intentionally changed outside the ABI-prescribed caller-visible result.

If a routine temporarily changes stack or processor state, restore it on every path. Keep cleanup and restoration visible in the control flow. Avoid hidden macro behavior in security-sensitive or performance-critical paths unless the macro expansion is easy to inspect.

## Prefer evidence over folklore

Instruction latency, throughput, micro-op decomposition, branch prediction, cache behavior, and available extensions vary by processor model and generation. Do not describe a sequence as faster based only on instruction count or age. Measure the actual target and retain a correct fallback when using optional features.

For claims about instruction semantics, use the processor vendor's architecture manual. For assembler directives and encodings, use the selected assembler's manual. For symbol, register, stack, and object-file rules, use the target ABI and platform specifications.

## Maintain source and build provenance

Keep generated objects, listings, debug data, executables, and benchmark output out of reviewed source directories. Record the exact target flags and tool versions in the build system. Make assembly warnings visible and treat unexplained warnings as defects.

Review source and final object code together. The source may not show all generated relocations, veneers, linker thunks, alignment padding, or section flags. Preserve the command and disassembly needed to reproduce a low-level failure.
