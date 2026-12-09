# Assembly Coding Standards

Project-agnostic low-level engineering guidance with a deliberately narrow x86-64 example baseline.

## Overview

Assembly is architecture- and assembler-dependent. This module separates shared engineering practices from examples written in NASM Intel syntax. The target-specific rules and examples use 64-bit x86-64 long mode, ELF64 objects, Linux user space, and the System V AMD64 ABI. They do not define other assembler dialects, operating systems, object formats, processor families, or ABIs.

Use this module for reviews and small routines that must interoperate with C on the declared target. Use the consuming project's compiler, linker, target flags, ABI documentation, and tested hardware as the source of truth.

## Compatibility and scope

- **ISA**: x86-64 in 64-bit long mode, also called AMD64 or Intel 64.
- **Assembler**: NASM Intel syntax. Examples use NASM directives and square-bracket memory operands.
- **Object format**: ELF64.
- **Operating system**: Linux user space for the examples.
- **ABI**: System V AMD64 psABI for the C interoperability examples.
- **Tools**: NASM with ELF64 output support and a C11 compiler such as GCC or Clang on Linux x86-64.
- **Excluded**: MASM syntax, GNU AT&T syntax, Microsoft x64 ABI, 32-bit x86, ARM/AArch64, RISC-V, kernel or firmware code, direct system calls, and privileged instructions.

The suffixes `.asm`, `.s`, and `.S` are used by different toolchains and projects. They identify only generic Assembly context in Augx. They do not prove which ISA, syntax, object format, or ABI a file uses.

## Search aliases

Search for `Assembly`, `asm`, `NASM`, `x86-64`, `AMD64`, `ELF64`, or `System V ABI`. These aliases improve discovery. They do not expand the supported target scope.

## Key benefits

- Keeps architecture-independent review practices separate from NASM and x86-64 specifics.
- Makes calling-convention, register, stack, data-layout, and pointer-range assumptions explicit.
- Provides offline examples that can be linked from a C11 test harness.
- Identifies target and dialect exclusions instead of presenting one Assembly model as universal.

## Installation

```sh
augx link coding-standards/assembly
```

## Usage

Use `augx search` or `augx gui` to find the module by its display name and aliases. Review the declared target before applying an ABI-specific rule.

```sh
augx search NASM
augx show coding-standards/assembly README.md
augx gui
```

Search and browse the module from the terminal manager with:

```sh
augx search assembly
augx gui
```

## Contents

### Rules

- **01-portable-engineering-principles.md**: Contracts, review, portability boundaries, and maintainability practices that apply across Assembly targets.
- **02-target-and-nasm-baseline.md**: Declared architecture, NASM syntax, ELF64 sections, symbols, relocations, and build configuration.
- **03-x86-64-instructions-and-data.md**: Operand widths, flags, extensions, alignment, data layout, and x86-64 endianness.
- **04-system-v-abi-and-c-interoperability.md**: Linux x86-64 calling convention, register preservation, stack alignment, and C interfaces.
- **05-memory-bounds-and-reliability.md**: Pointer ranges, overflow, alignment, ownership, and failure contracts.
- **06-testing-debugging-and-performance.md**: Reproducible builds, harnesses, disassembly, debugging, and measurement.
- **07-security-and-platform-boundaries.md**: Privilege, executable memory, side channels, CPU features, and explicit exclusions.

### Examples

- **bounded_sum.asm**: A leaf function that sums a caller-provided `uint64_t` range with defined modulo arithmetic.
- **copy_bytes.asm**: A bounded byte copy routine with an explicit non-overlap contract and direction-flag handling.
- **verify.c**: A dependency-free C11 harness covering normal, empty, overflow, and copy cases.
- **examples/README.md**: Target details and commands that build outside the module directory.

## Character Count

The `characterCount` field records the recursive character count for all files in this module, including metadata and examples. It is maintained with the repository module-system utility.

## Version

1.0.0
