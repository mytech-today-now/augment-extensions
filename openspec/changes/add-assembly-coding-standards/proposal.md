# Proposal

## Why

Assembly guidance needs an explicit architecture, assembler dialect, object format, operating system, and ABI scope. A focused module can provide useful low-level standards without implying that one syntax or calling convention applies to every processor family.

## What Changes

- Add `coding-standards/assembly` with project-agnostic rules scoped to x86-64 NASM syntax, ELF64 objects, Linux user space, and the System V AMD64 ABI.
- Add offline examples that interoperate with a C11 harness and document the exact assembler and compiler requirements.
- Recognize `.asm`, `.s`, and `.S` files as generic Assembly context without inferring an ISA or assembler dialect from their suffix.
- Verify manifest-driven CLI discovery, GUI browsing and link lifecycle, static assets, catalogs, and installed package contents.
- Update the coding-standards index, terminal-manager and automatic-context specifications, README, and changelog.
- Select root version 3.9.0 as a backward-compatible feature release from source version 3.8.1.

## Capabilities

### New Capabilities

- `coding-standards/assembly`: Scoped x86-64 NASM guidance, ELF64/Linux interoperability rules, examples, exclusions, and official references.

### Modified Capabilities

- `terminal-manager`: Include Assembly in manifest-driven coding-standards search, browse, asset, selection, and link behavior.
- `automatic-module-context`: Treat common Assembly source suffixes as generic Assembly relevance only.

## Impact

Adds one module and focused integration tests. Updates the source-context suffix map, package verifier, maintained catalogs, documentation, OpenSpec records, and version metadata. The module relies on existing discovery and GUI behavior and adds no runtime dependency or separate GUI registry. NASM and a Linux x86-64 C toolchain are not installed in the current environment, so assembler execution will be reported as not run if they remain unavailable.
