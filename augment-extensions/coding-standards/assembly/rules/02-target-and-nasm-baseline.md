# Target Selection and NASM Baseline

## Declare the unit's build contract

The target-specific guidance in this module applies to x86-64 long mode assembled with NASM Intel syntax into ELF64 objects for Linux user space. The C examples use the System V AMD64 ABI. These are separate choices: the CPU architecture does not determine the assembler dialect, object format, operating system, or calling convention.

State target information in the build configuration and nearby documentation. Include the minimum CPU features, assembler output format, compiler target, ABI, link mode, and whether code must be position-independent. Verify the final object and executable with the target toolchain.

Do not apply these examples directly to MASM, GNU AT&T syntax, Microsoft x64, 32-bit mode, ARM, RISC-V, kernels, firmware, boot code, or direct system calls. Those environments need their own rules and reviewed examples.

## Use NASM syntax consistently

NASM is case-sensitive. Its Intel-style instruction syntax writes the destination before the source and uses square brackets for memory operands. A bracketed expression denotes a memory access; an unbracketed label or number is an immediate or address expression according to context.

```nasm
bits 64
default rel

section .rodata
element_size equ 8

section .text
global sum_u64
```

The fragment is NASM syntax for 64-bit x86 and ELF-style sections. It is not MASM or GNU assembler syntax. Do not mix directives or operand order from a different assembler in the same source file.

Use `bits 64` to make the intended instruction mode explicit. `default rel` makes eligible NASM address references relative by default. Still review each relocation and confirm that the selected output format and linker model support the intended address form.

## Keep sections and symbols intentional

Use `.text` for code, `.rodata` for immutable constants, `.data` for initialized writable state, and `.bss` for zero-initialized storage in ELF objects. Keep code read-only and data non-executable. Export only the symbols required by callers with `global`; declare external symbols with `extern` and verify their final names with the compiler and linker.

Use local labels for implementation details and descriptive global names for C interfaces. Avoid relying on assembler defaults for alignment, visibility, symbol type, or relocation behavior. Confirm any symbol metadata directives against the NASM and ELF documentation.

## Make build options explicit

For the shipped examples, assemble for ELF64 and link with a Linux x86-64 C compiler. Keep the object files and executable outside the module directory. Do not omit target flags from a shared build script just because the local machine happens to be x86-64.

```sh
nasm -f elf64 -Wall -Werror examples/bounded_sum.asm -o "$BUILD_DIR/bounded_sum.o"
```

The output format is part of the source contract. Do not pass an ELF object to a Windows COFF or Mach-O link step. Do not assume that successful assembly proves that an object is loadable on the target or that its ABI is correct.

## Avoid opaque instruction selection

Use documented instructions from the declared x86-64 baseline. If an implementation requires an optional extension, state the CPU requirement and provide dispatch or a fallback in the calling layer. Do not execute a feature-detection instruction or vector operation before confirming the minimum processor supports it.

Keep macros small and review their expansion. An assembler macro can duplicate code, alter local-label scope, change section state, or hide instruction selection. Prefer straightforward source when it makes control flow and relocation behavior easier to inspect.

### Target review checklist

1. Confirm the architecture and instruction-set baseline in the build configuration.
2. Confirm the assembler dialect and output format used by the actual build.
3. Confirm the linker and operating system match the object file and ABI.
4. Inspect relocations and section permissions in the final linked artifact.
