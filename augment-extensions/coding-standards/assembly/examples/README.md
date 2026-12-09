# Assembly Examples

## Target

These examples use x86-64 long mode, NASM Intel syntax, ELF64 objects, Linux user space, and the System V AMD64 ABI. `bounded_sum.asm` and `copy_bytes.asm` export C-callable functions. The harness uses only the C standard library.

## Requirements

- Linux x86-64 or an equivalent x86-64 Linux environment such as WSL 2.
- NASM with ELF64 output support.
- A C11 compiler available as `cc`, such as GCC or Clang.

These are example tool requirements, not Augx runtime dependencies. The source suffix `.asm` does not establish its architecture or syntax outside this documented example set.

## Build and run

Run these commands from the module directory. Replace `$BUILD_DIR` with a new directory outside this module, such as one created by `mktemp -d`.

```sh
BUILD_DIR="$(mktemp -d)"
nasm -f elf64 -Wall -Werror examples/bounded_sum.asm -o "$BUILD_DIR/bounded_sum.o"
nasm -f elf64 -Wall -Werror examples/copy_bytes.asm -o "$BUILD_DIR/copy_bytes.o"
cc -std=c11 -Wall -Wextra -Wpedantic -Werror \
  examples/verify.c "$BUILD_DIR/bounded_sum.o" "$BUILD_DIR/copy_bytes.o" \
  -o "$BUILD_DIR/verify"
"$BUILD_DIR/verify"
```

The harness exits with status zero when all expected results match. It intentionally tests unsigned wraparound and zero-length calls. It does not pass invalid nonzero lengths or invalid pointers because those violate the function contracts and can fault the process.

## Contracts

- `sum_u64(values, count)` reads exactly `count` unsigned 64-bit values when `count` is nonzero. The caller must provide a readable range. For zero count it does not dereference `values`. The returned sum is modulo 2^64.
- `copy_bytes(destination, source, count)` copies exactly `count` bytes. For nonzero count both ranges must be valid and must not overlap. For zero count neither pointer is dereferenced. The function returns the original destination pointer and leaves the direction flag clear.

Inspect the object with `readelf -h -S -s -r` and `objdump -drwC -Mintel` when verifying sections, symbols, relocations, and machine code. Do not commit generated objects or executables.
