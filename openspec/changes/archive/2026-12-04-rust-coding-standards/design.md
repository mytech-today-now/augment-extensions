# Design

## Context

See `proposal.md` for motivation and `specs/` for observable requirements. Repository inspection found manifest-driven module discovery and search, a generic prompt-driven GUI with static contained file browsing, shared link/unlink services, and a recursive character counter. `show.ts` already labels and highlights `.rs`. The missing language paths are the `.rs` entry in automatic context selection and the project-agnostic scan extension set. The npm allowlist already includes the full `augment-extensions/` tree; the installed-consumer verifier maintains explicit expected module lists.

## Goals / Non-Goals

**Goals:**

- Reuse the existing flat rules, metadata, CLI, GUI, package, and catalog contracts.
- Make the `.rs` path participate in both automatic selection and project-agnostic scanning.
- Keep the included example dependency-free and reproducible from its own Cargo manifest.

**Non-Goals:**

- Add a Rust-specific GUI menu, registry, async runtime, third-party crate, or project architecture.
- Change the root Augx package version or install a Rust toolchain.
- Change Rust syntax highlighting or language identification, which already support `.rs`.

## Decisions

1. **Use `coding-standards/rust` and generic discovery.** Add the canonical module, synchronized manifest and sidecar metadata, flat rules, documentation, and examples. This avoids duplicating the registry and GUI behavior already provided by manifest discovery.
2. **Limit shared code changes to demonstrated `.rs` gaps.** Add Rust to `context-refresh.ts` and `.rs` to `module-system.ts` project-agnostic scanning. Add regression tests for Rust, existing C++ suffix distinctions, Fortran, and Swift. Keep the existing `.rs` display and highlight mappings unchanged.
3. **Use a small, dependency-free example crate.** The example explicitly declares edition 2021 and `rust-version = "1.70"` as its reproducible baseline. These values describe the fixture only. Consuming projects remain authoritative. The code uses the standard library and is intended to run on targets supported by the selected Rust toolchain.
4. **Update generated and curated surfaces through their owners.** Generate `cli/MODULES.md` with the catalog command. Update `modules.md`, the README language inventory, `.gitattributes`, and the package verifier's explicit module expectations. Keep `package.json` unchanged because it already includes all extension modules.
5. **Track implementation against the OpenSpec and Beads records.** The task is `bd-c9cp`; coordination entries will associate the Rust capability, automatic context change, and affected files.

## Verified implementation checklist

- [x] Generic discovery, search, show, validation, and GUI browsing/linking are manifest-driven.
- [x] The GUI already displays static README, flat rules, and example assets without executing them.
- [x] CLI file inspection already maps `.rs` to Rust for display and syntax highlighting.
- [x] Automatic context selection and project-agnostic source scanning lack `.rs` support.
- [x] npm packaging already includes `augment-extensions/`; the installed verifier needs explicit Rust expectations.
- [x] `modules.md`, `cli/MODULES.md`, and the README language inventory are maintained or generated separately.

## Risks / Trade-offs

- **The exact example MSRV compiler may not be installed.** Run the available compiler and report its version; do not download another toolchain. Mark exact 1.70 verification separately if unavailable.
- **Official Rust documentation links may trigger the project's advisory URL heuristic.** Keep source validation warnings distinct from errors and preserve the primary references.
- **Recursive module counts include metadata and README text.** Recalculate all declarations after final content and enforce LF endings for stable cross-platform counts.
