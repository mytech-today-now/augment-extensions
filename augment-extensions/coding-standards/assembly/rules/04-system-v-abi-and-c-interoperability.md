# System V ABI and C Interoperability

## Scope

This file describes only the System V AMD64 ABI used by the module's Linux x86-64 examples. It does not describe the Microsoft x64 ABI, a 32-bit calling convention, or a kernel entry convention. The x86-64 psABI is authoritative for aggregate classification, floating-point parameters, variadic calls, vector state, and other cases not summarized here.

## Match the C declaration

Write a C prototype before implementing the assembly routine. Match pointer types, widths, signedness, argument count, return type, and null and length rules. Keep exported symbols unmangled and confirm their exact ELF symbol names. Do not infer C structure layout from an assembly declaration without checking the compiler ABI.

For the integer and pointer arguments used in the examples, the first six argument registers are `RDI`, `RSI`, `RDX`, `RCX`, `R8`, and `R9`. Integer and pointer results use `RAX` for the simple scalar examples. This summary is not a complete argument classification algorithm.

## Preserve callee-saved state

The System V AMD64 ABI requires a callee to restore `RBX`, `RBP`, and `R12` through `R15` if it changes them. Restore `RSP` to its incoming value before returning. General-purpose argument and scratch registers used by the examples are caller-saved, but callers must still follow the ABI for any additional register classes they use.

Keep a routine leaf-like if it does not need nested calls. If it calls another function, preserve values that must survive the call, align the stack as required before the call, and restore every saved register on every return path. At ordinary function entry the return address affects stack alignment. Calculate alignment from the function's actual prologue and any stack arguments instead of guessing.

## Maintain ABI-visible processor state

The direction flag must be clear at ABI function boundaries. Code using string instructions such as `rep movsb` must ensure the required state before use and return with the flag clear. Examples should not modify control state or floating-point state without a specific ABI reason.

Do not rely on the 128-byte red zone except in a context where the System V user-space ABI guarantees it. The red zone is not a general property of x86-64, and kernel or interrupt code has different constraints. The shipped examples do not use it.

## Use unwind metadata when callers need unwinding

An assembly function that may participate in C++ exceptions, stack traces, profilers, or asynchronous unwinding needs valid unwind metadata for its actual prologue and epilogue. Do not claim that a function is safe to unwind because it eventually restores `RSP`. If the project cannot produce and verify the required metadata, keep the function outside exception-crossing paths and document the limitation.

## Keep ABI-specific details out of shared interfaces

Prefer a narrow C interface with fixed-width types and explicit lengths. Put platform-specific symbol names and calling-convention attributes in the platform layer. Keep Windows, Linux, and other platform implementations separate when their ABI or object format differs.

Do not use these Linux examples as templates for Windows. Microsoft x64 uses different argument registers, stack requirements, preserved registers, object format, and toolchain conventions. A shared C header does not make assembly implementations ABI-compatible by itself.

### Call-boundary checklist

1. Match the exported symbol and prototype used by the C caller.
2. Keep the first six integer or pointer arguments in the documented `RDI`, `RSI`, `RDX`, `RCX`, `R8`, and `R9` order for this ABI.
3. Save and restore any callee-saved register the routine changes.
4. Align and restore the stack before and after every nested call.
5. Leave ABI-visible processor state, including the direction flag, in its required state.

For a routine that does not call another function and uses only caller-saved registers, keep the return path simple:

```nasm
; Example only: x86-64 Linux System V ABI
xor     eax, eax
ret
```
