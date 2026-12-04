# Proposal

## Why

Rust projects have no dedicated, independently linkable coding-standards module in this repository. The existing source viewer already recognizes `.rs`, but automatic context selection and project-agnostic source scanning do not, so Rust guidance cannot participate consistently in the current language-aware paths.

## What Changes

- Add a substantive `coding-standards/rust` module with synchronized metadata, flat rules, a dependency-free Cargo example, tests, references, and a changelog.
- Add `.rs` support to automatic linked-module context selection and project-agnostic source scanning, with regression coverage for existing languages.
- Add Rust to the maintained language inventory, curated catalog, generated catalog, and installed package-consumer checks.
- Keep generic manifest discovery and GUI flows. Do not add a Rust-only menu or registry.

## Capabilities

### New Capabilities

- `coding-standards/rust`: A discoverable, project-agnostic Rust guidance module with explicit edition and MSRV boundaries.

### Modified Capabilities

- `automatic-module-context`: Recognize Rust module metadata and `.rs` source paths when selecting linked guidance.

## Impact

The module and its tests, `cli/src/lib/context-refresh.ts`, `cli/src/utils/module-system.ts`, the installed GUI package verifier, maintained catalogs, `README.md`, `.gitattributes`, OpenSpec records, coordination metadata, and the Beads issue are affected. No runtime dependency or root package version change is required.
