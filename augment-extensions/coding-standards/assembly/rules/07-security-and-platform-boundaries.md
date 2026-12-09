# Security and Platform Boundaries

## Keep privilege explicit

This module covers Linux user-space functions only. It does not provide kernel, bootloader, firmware, hypervisor, interrupt-handler, device-register, or direct system-call guidance. Those contexts have different privilege, memory, interrupt, stack, and ABI contracts.

Do not add privileged instructions or raw system calls to a user-space example. Route operating-system requests through documented APIs unless the project has a separately reviewed system-call layer for a fixed target.

## Treat every memory access as security-sensitive

Validate sizes and offsets at the higher-level boundary before entering assembly. Never use an untrusted count as an unbounded loop. Keep copies within the validated destination capacity, and make overlap behavior explicit. A segmentation fault is not a bounds-checking strategy.

Avoid returning pointers to stack data or storing pointers into unowned mutable global state. Keep code and data in their intended ELF sections. Do not request an executable stack. Verify section permissions and linker hardening in the final artifact instead of assuming source directives are sufficient.

## Handle secret-dependent behavior deliberately

Branches, memory indices, and instruction timing can expose information through cache or timing side channels. If secret values affect the control flow or addresses, consult a cryptography reviewer and use a verified constant-time implementation for the target. A branch-free source fragment alone is not proof of constant-time execution across processors.

Do not invent cryptographic primitives, key handling, secure erasure, or timing claims in general-purpose Assembly guidance. Use maintained cryptographic libraries with documented support unless there is an explicit, reviewed need for specialized code.

## Gate optional processor features

An instruction may fault on a processor that does not support it or when the operating system has not enabled the required extended state. Document CPU and OS state requirements, use reliable feature detection before dispatch, and provide a tested fallback when needed. Do not treat one developer machine as the deployment baseline.

## Keep platform-specific behavior isolated

Do not transfer Linux ELF, System V ABI, syscall, or linker assumptions to Windows, macOS, or a bare-metal target. Do not mix NASM, MASM, and GNU assembler directives in one file and assume they are portable. Put each platform implementation behind an explicit build selection and a stable higher-level interface.

When platform-specific behavior is required, link to the exact vendor, OS, assembler, and ABI documentation used by the project. Record the version or revision consulted when that detail affects correctness or security.

For a Linux ELF executable, inspect the stack program header and confirm it is not marked executable:

```sh
readelf -W -l "$BUILD_DIR/program" | grep GNU_STACK
```

Review the reported flags with the linker's security settings. This inspection is specific to Linux ELF and does not replace the equivalent check for another target format.

### Security review checklist

1. Confirm the routine stays in its declared privilege and operating-system boundary.
2. Check every input-derived pointer, offset, length, and loop counter.
3. Confirm the linked artifact does not request executable stack memory.
4. Identify secret-dependent branches or addresses and obtain cryptographic review when needed.
5. Verify optional instruction features before dispatching to specialized code.
