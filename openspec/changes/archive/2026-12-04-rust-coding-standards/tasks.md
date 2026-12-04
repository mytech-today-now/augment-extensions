# Tasks

## 1. Rust module and behavior tests

- [x] 1.1 Add the Rust module manifests, README, changelog, flat rules, `.rs` example crate, tests, and LF attribute; verify the example with the available Cargo toolchain and run the module integration test. Cargo check passed; unit test execution is skipped because the MSVC linker is unavailable.
- [x] 1.2 Add behavior tests for canonical discovery, synchronized inventories and counts, case-insensitive CLI search, show, validation, static GUI browsing, malformed metadata, cancellation, repeated link operations, and preservation of unrelated project state; run the focused integration test.

## 2. Rust source integration

- [x] 2.1 Add `.rs` to automatic context selection and project-agnostic scanning; test Rust selection and compaction recovery, Rust file inspection, project-agnostic scanning, and existing Fortran, Swift, and C++ suffix behavior.

## 3. Catalogs and installed consumer

- [x] 3.1 Update the README language inventory, curated `modules.md`, generated `cli/MODULES.md`, and installed package verifier; verify catalog generation and run the installed package consumer checks.

## 4. Integrated verification and tracking

- [x] 4.1 Run the focused CLI and GUI tests, source mapping tests, build, lint, module validation, catalog check, package consumer, and interactive `augx gui` smoke test when a usable terminal is available; record exact outcomes and any unavailable evidence. Cargo unit test execution remains unverified because `link.exe` is unavailable; Cargo test code compiles.
- [x] 4.2 Recalculate and verify both module character counts at 26,599, the OpenSpec deltas, coordination entries for 31 affected files, no-em-dash content, and Beads linkage to `bd-c9cp`.

## Workflow follow-up

- Archive this change after implementation tasks and validation are complete, then verify the synced main specifications and archived task state.
