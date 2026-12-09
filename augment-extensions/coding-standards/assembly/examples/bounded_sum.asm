; Target: x86-64 long mode, NASM syntax, ELF64, Linux System V AMD64 ABI.
; uint64_t sum_u64(const uint64_t *values, size_t count)
; Precondition: for count > 0, values points to count readable uint64_t values.
; Returns the unsigned sum modulo 2^64. Does not modify memory.

bits 64
default rel

section .text
global sum_u64

sum_u64:
    xor     eax, eax
    test    rsi, rsi
    jz      .done

.loop:
    add     rax, qword [rdi]
    add     rdi, 8
    dec     rsi
    jnz     .loop

.done:
    ret

section .note.GNU-stack noalloc noexec nowrite progbits
