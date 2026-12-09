# Testing, Debugging, and Performance

## Build reproducibly

Record assembler, compiler, linker, architecture, ABI, object format, and relevant CPU feature options. Run the assembler with warnings enabled. Keep all generated files in an external build directory and verify the exact object format before linking.

The examples in this module can be built on Linux x86-64 with NASM ELF64 output and a C11 compiler. The documented commands do not require network access or a repository package. A successful assembler run proves syntax and encoding acceptance only; it does not prove ABI correctness, runtime safety, or portability.

## Test through the public ABI

Use a C harness with the same prototypes that production callers use. Cover ordinary values, zero-length ranges, boundary lengths, signedness, overflow behavior, preserved state, and documented aliasing rules. For routines that can change callee-saved registers, use an ABI-focused test or compiler-generated caller that verifies the required state.

Test each declared target separately. Cross-assemble and link with the actual target compiler when the project supports multiple operating systems or object formats. Do not infer support from a successful source search or one local build.

## Inspect generated code

Use NASM listing output while diagnosing source-to-instruction mapping. Inspect ELF headers, symbols, sections, relocations, and disassembly with tools such as `readelf` and `objdump`. Check that code and data land in the intended sections, global symbols have the expected names, relocations match the link model, and the object does not request an executable stack.

Use a debugger on the target binary to inspect registers, flags, stack state, and memory around the failing instruction. Capture the exact command, target, and disassembly for a reproducible report. Do not assume a source line maps one-to-one to a machine instruction.

## Measure before optimizing

First establish correctness and a repeatable baseline. Benchmark representative data on supported hardware, include warm and cold behavior where relevant, and measure the complete call boundary when callers pay that cost. Prevent the compiler from removing or simplifying the measured work.

Do not infer speed from fewer source lines or fewer instructions. Check dependency chains, branch behavior, cache effects, instruction throughput, and CPU generation. Keep readability and a tested fallback when a specialized instruction does not materially improve the target workload.

## Document maintenance information

For each example, include the intended architecture, syntax, ABI, tool requirements, and commands. For production code, document why assembly is needed, the owning C or higher-level interface, the expected performance benefit, and the owner responsible for revalidation on new targets.

### Minimal object inspection

Build in an external directory, then inspect the target object before linking it into a larger program:

```sh
nasm -f elf64 -Wall -Werror source.asm -o "$BUILD_DIR/source.o"
readelf -h -S -s -r "$BUILD_DIR/source.o"
objdump -drwC -Mintel "$BUILD_DIR/source.o"
```

### Verification checklist

1. Build with the same target options used by the consuming project.
2. Call exported routines through their C prototypes.
3. Cover empty, boundary, overflow, and error contracts.
4. Inspect symbols, sections, relocations, and disassembly.
5. Measure on the supported processor before accepting an optimization.
