# Design

## Context

Valid manifests under `augment-extensions/` drive CLI discovery and the terminal manager's category browsing, search, details, assets, and link flow. The npm package ships the module tree and verifies selected language-module contracts through `scripts/verify-gui-package.cjs`. `modules.md` is curated, while `cli/MODULES.md` is generated. Source-aware context selection uses extension-to-keyword mappings in `cli/src/lib/context-refresh.ts`.

## Goals and Non-Goals

**Goals:**

- Provide actionable low-level guidance with clear boundaries between architecture-independent engineering advice and target-specific examples.
- Keep module metadata, file inventory, recursive character count, README, changelog, and examples synchronized.
- Exercise search aliases, CLI commands, GUI lifecycle, static asset browsing, source-context matching, and package inclusion.
- Preserve unrelated module links and use the existing manifest-driven GUI.

**Non-Goals:**

- Claim support for all Assembly architectures, syntaxes, ABIs, object formats, operating systems, firmware, kernels, or privileged instructions.
- Add a GUI registry, assembler runtime dependency, generated binary, or new package dependency.
- Infer a processor or dialect from `.asm`, `.s`, or `.S` alone.
- Change release automation behavior or publish to npm.

## Decisions

- Use canonical ID `coding-standards/assembly`, internal name `assembly-standards`, display name `Assembly Coding Standards`, and module version `1.0.0`.
- Limit dialect-specific rules and examples to NASM Intel syntax, 64-bit x86-64 long mode, ELF64, Linux user space, and the System V AMD64 ABI. Explicitly exclude MASM, GNU AT&T syntax, Microsoft x64 ABI, 32-bit x86, ARM/AArch64, RISC-V, kernel, firmware, and direct syscall examples.
- Keep portable engineering principles separate from x86-64 and NASM details. Mark each example with its target and document caller-provided memory bounds and unsigned overflow semantics.
- Use small, dependency-free NASM functions plus a standard C11 harness. Require a NASM build with ELF64 output and a Linux x86-64 C compiler. Keep build output outside the module tree.
- Add `.asm`, `.s`, and `.S` as case-insensitive source-context suffixes mapping only to the generic `assembly` term. Do not map those suffixes to NASM, x86-64, ELF, Linux, or an ABI.
- Put aliases such as `asm`, `NASM`, `x86-64`, `AMD64`, and `ELF64` in searchable metadata tags. Test that each query returns the canonical module once and unrelated language modules remain separate.
- Validate the exact declared file inventory and recursive character count using existing module-system utilities. Generate `cli/MODULES.md` with the CLI catalog command and update the curated catalog and package verifier.
- Select root version `3.9.0` from `3.8.1` because this adds backward-compatible package capability. Preview and apply only the documented version-sync script. Let the existing main-branch workflow create release candidates and the GitHub Release.

## Risks and Limits

- **No assembler or C compiler is installed locally:** inspect source and run module integration checks; report assembly build and execution as not run if the toolchain stays unavailable.
- **Assembly source suffixes are ambiguous:** expose generic Assembly relevance only and keep architecture and dialect decisions in explicit project configuration and documentation.
- **ABI details vary by operating system and data type:** constrain detailed calling-convention guidance to the official x86-64 System V psABI and direct other targets to their own ABI documents.
- **A passing local package check does not prove hosted release completion:** verify the pushed commit, remote tag, workflow result, release object, and release notes separately.
