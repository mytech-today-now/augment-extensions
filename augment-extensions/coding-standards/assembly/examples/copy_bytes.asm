; Target: x86-64 long mode, NASM syntax, ELF64, Linux System V AMD64 ABI.
; void *copy_bytes(void *destination, const void *source, size_t count)
; Precondition: nonzero ranges are valid and do not overlap.
; Returns the original destination and leaves the direction flag clear.

bits 64
default rel

section .text
global copy_bytes

copy_bytes:
    mov     rax, rdi
    mov     rcx, rdx
    cld
    rep     movsb
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
