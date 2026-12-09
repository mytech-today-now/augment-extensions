# Proposal

## Why

Augx has separate coding-standards modules for several .NET and compiled languages, but no F# module. F# users need focused guidance for its type system, functional patterns, lazy collections, task interoperation, and .NET public APIs, with behavior verified through the existing module lifecycle.

## What Changes

- Add a project-agnostic `coding-standards/fsharp` module with synchronized metadata, seven focused rules, documentation, and a dependency-free runnable example project.
- Add F# source and project extensions to linked automatic context refresh and project-agnostic module scans.
- Extend source and installed-package regression coverage for aliases, static GUI browsing, link/unlink preservation, context refresh, and packaged assets.
- Update the curated and generated catalogs, the coding-standards index, and the terminal-manager coding-standards inventory.
- Keep module discovery manifest-driven. Do not add a GUI registry, install an SDK, or change the workspace version.

## Capabilities

### New Capabilities

- `coding-standards/fsharp`: Baseline-aware F# language and .NET interoperation guidance with reproducible examples.

### Modified Capabilities

- `terminal-manager`: The maintained canonical coding-standards inventory includes F# and verifies its independent search and link behavior.

## Impact

Adds module assets, context-refresh extension mappings, project-agnostic scan coverage, focused integration tests, package-consumer checks, OpenSpec records, and catalog entries. No third-party module dependency or CLI version change is expected.
