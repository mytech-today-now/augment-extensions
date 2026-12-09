# Assembly Coding Standards

## Purpose

Defines project-agnostic low-level guidance with an explicit x86-64 NASM and Linux user-space baseline.

## ADDED Requirements

### Requirement: Assembly guidance declares its target boundaries

The module SHALL distinguish architecture-independent engineering practices from target-specific guidance. Its target-specific rules and examples SHALL identify x86-64 long mode, NASM Intel syntax, ELF64, Linux user space, and the System V AMD64 ABI. It SHALL state that these rules do not define MASM, GNU AT&T syntax, Microsoft x64, 32-bit x86, ARM/AArch64, RISC-V, firmware, kernel, or other ABI behavior.

#### Scenario: Agent applies the declared dialect

- **GIVEN** a project uses NASM syntax for x86-64 Linux ELF64 code
- **WHEN** an agent uses the module to review instructions, sections, data, or symbols
- **THEN** the agent can identify the relevant syntax and target assumptions
- **AND** the guidance does not imply that these assumptions apply to another dialect or target

#### Scenario: Project target differs from module examples

- **GIVEN** a project uses MASM, GNU AT&T syntax, Microsoft x64, a non-x86 ISA, or privileged code
- **WHEN** an agent uses the module
- **THEN** the agent treats the target-specific examples as out of scope and requests or consults the project's authoritative architecture and ABI documentation

### Requirement: ABI and memory contracts are explicit

Target-specific guidance SHALL identify the System V AMD64 ABI boundary for its examples. Every example that accesses caller-provided memory SHALL document its pointer and length preconditions. Examples SHALL document observable overflow, register, stack, and direction-flag behavior where relevant.

#### Scenario: C interoperability preserves the ABI

- **GIVEN** an example is called from a Linux x86-64 C program
- **WHEN** the example returns to its caller
- **THEN** it preserves the ABI-required callee-saved registers and stack state
- **AND** its declared return value and argument contract match the C prototype

#### Scenario: Caller provides a bounded range

- **GIVEN** an example iterates through a pointer and element count
- **WHEN** the caller supplies that range
- **THEN** the example accesses no element beyond the declared count
- **AND** the documentation makes the caller responsible for supplying a valid range

### Requirement: Examples are reproducible and dependency-light

The module SHALL document the target architecture, assembler dialect, object format, operating system, ABI, required tools, and build or run commands for each shipped example set. It SHALL not require credentials, network access, generated binaries in the module, or a repository runtime dependency.

#### Scenario: Consumer verifies examples locally

- **GIVEN** a Linux x86-64 environment with NASM ELF64 output and a C11 compiler
- **WHEN** a consumer follows the module example commands
- **THEN** the assembly objects and C harness build into a consumer-selected output directory
- **AND** the harness checks documented results without relying on external services
