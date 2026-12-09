# Design

## Context

Valid module manifests drive CLI discovery, search, terminal GUI browsing, and module assets. The current context-refresh map covers C# and Fortran but not F# extensions. The package verifier separately maintains recent-module expectations and the full coding-standards list. See `proposal.md` for motivation and the delta specs for behavior contracts.

## Goals / Non-Goals

**Goals:**

- Add a complete, independently versioned F# module using the established flat rules and synchronized metadata format.
- Use metadata tags for F# search spellings and existing manifest-driven CLI and GUI flows.
- Add automatic context and project-agnostic scan mappings for `.fs`, `.fsi`, `.fsx`, and `.fsproj`.
- Verify source behavior and an installed npm consumer, including unrelated configuration preservation.

**Non-Goals:**

- Add an F#-specific GUI registry or change shared discovery behavior.
- Install or publish a .NET SDK, execute examples while browsing, or add third-party module dependencies.
- Change workspace versioning or prescribe a .NET baseline for consuming projects.

## Decisions

1. **Use canonical ID `coding-standards/fsharp` and searchable aliases in metadata.** Discovery already derives module IDs from directory paths and searches manifest names, descriptions, and tags. A separate alias registry would duplicate metadata and risk searches returning C#, Q#, or Fortran for F# terms.
2. **Use flat rules and a self-contained `net10.0` sample.** Flat Markdown matches the loader's rule directory contract. The sample framework is stated as a demonstration target, uses the SDK's default F# language version, clears external package sources, and is not a consumer minimum.
3. **Map only F# source and project extensions.** The context refresher associates file extensions with language terms. Add `.fs`, `.fsi`, `.fsx`, and `.fsproj` to its existing map, and scan those text files during project-agnostic validation because the module ships F# source and a project file.
4. **Extend existing integration boundaries.** Keep source GUI lifecycle tests in a focused Jest suite. Extend the installed-package verifier's exact module inventory, alias checks, browse checks, GUI selection, and context-refresh cases instead of creating another verifier.

## Risks / Trade-offs

- **[F# SDK or target runtime is unavailable]** The example cannot be compiled here. Check tool availability first, do not install global tooling, and report compilation as unverified if the compatible toolchain is absent.
- **[F# punctuation aliases collide with existing language names]** Test each spelling against the live discovered metadata and assert that unrelated C#, Q#, and Fortran IDs are absent.
- **[Recursive module count drifts after edits]** Use the repository counter, root module-scoped LF attributes, explicit file inventories, and a fixed-point count check before catalog generation.
- **[Installed package omits nested assets]** Compare the packed module inventory and GUI assets with the source manifest through the existing external consumer verifier.

## Migration Plan

No consumer configuration migration is needed. Linking remains opt-in. Existing linked-module configuration and unknown fields must remain intact when users link or unlink F# through the CLI or GUI.
