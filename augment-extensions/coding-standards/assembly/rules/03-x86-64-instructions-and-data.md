# x86-64 Instructions and Data

## Specify operand width

Make the width of each memory access and data field obvious. Use NASM size qualifiers when the instruction cannot determine the memory operand size. Define constants for repeated sizes and offsets rather than scattering numeric literals through an addressing expression.

Do not assume a source-language type automatically carries into assembly. A C `size_t`, pointer, `uint32_t`, and signed `int64_t` have different widths or interpretation. Match the declaration, instruction width, and ABI. Review truncation when writing a narrow register and the zero-extension behavior of writes to 32-bit general-purpose registers in 64-bit mode.

Choose extension instructions deliberately. Zero extension preserves an unsigned value; sign extension preserves a signed value. A narrow load followed by arithmetic in a wider register must state which interpretation is intended.

## Track flags and control flow

Conditional branches consume processor flags set by earlier instructions. A later arithmetic, logical, or compare instruction may replace those flags. Keep the producer and consumer adjacent when practical, and document the intended signed or unsigned condition.

Use signed conditions for signed comparisons and unsigned conditions for unsigned comparisons. They are not interchangeable for values whose high bit is set. When a result must report overflow, inspect and return that condition explicitly. The `add` instruction does not turn signed overflow into a language-level exception or C error automatically.

Use short, structured loops with a clear bound. Initialize counters before entry, test zero-length ranges before dereferencing, and verify that loop increments cannot wrap before the termination condition is reached.

## Document arithmetic semantics

Unsigned integer operations at a fixed width produce bit patterns. If a routine returns an unsigned sum, state whether the result wraps modulo 2^N or reports overflow. If overflow is an error, check it before using the wrapped result.

Signed source-language overflow can have different rules from machine arithmetic. Do not transfer C, C++, Rust, or compiler optimization assumptions directly to hand-written instructions. Use the source-language contract and target instruction flags explicitly.

## Respect data alignment and layout

Document alignment for every object passed to an instruction that requires or benefits from it. Do not infer structure padding from a C declaration without checking the target compiler, packing options, and ABI. Avoid unaligned vector or atomic accesses unless the target instruction and the required alignment behavior are verified.

For x86-64, multi-byte scalar values use little-endian byte order. That property does not make a native structure a portable file or network format. Serialize fields explicitly with a specified width, byte order, and version rather than copying an in-memory structure.

NASM directives such as `db`, `dw`, `dd`, and `dq` declare byte, word, doubleword, and quadword values. Use a directive only when its width matches the data contract. `align` is an assembler directive that affects emitted layout; confirm the required alignment in the object and linker output.

## Keep address calculations bounded

An effective address combines a base, optional index, scale, and displacement. Check the scale and arithmetic width against the documented range. If an index is multiplied by an element size, ensure the multiplication cannot wrap and that the resulting address remains inside the caller-provided allocation.

Do not use an absolute address for a symbol when the link model requires position-independent code. Prefer target-supported relative references and inspect relocations with the object tools. A source-level address expression does not guarantee a relocation-free or loadable object.

## Treat special register state as part of the contract

SIMD, floating-point, flags, control registers, and extended processor state have separate rules. This module's examples do not use them. Consult the target ABI and processor manual for register preservation, state save and restore, alignment, feature availability, and exception behavior before adding such instructions.

### Width review example

This NASM x86-64 fragment intentionally loads the same byte with two different signedness rules:

```nasm
movzx   eax, byte [rdi]   ; unsigned byte becomes a zero-extended integer
movsx   rax, byte [rdi]   ; signed byte becomes a sign-extended integer
```

### Instruction review checklist

1. Confirm the source-language width and signedness.
2. Confirm the effective memory operand width.
3. Check whether the instruction changes flags used by a later branch.
4. Check that index arithmetic and alignment match the documented range.
