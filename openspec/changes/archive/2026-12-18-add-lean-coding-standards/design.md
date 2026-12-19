# Design

## Context

Valid module manifests drive CLI and GUI discovery, while the curated module catalog, generated CLI catalog, coding-standards index, terminal-manager specification, and installed-package verifier maintain explicit inventories. The generic loader already supports coding-standards modules, so the expected implementation does not need a Lean-specific GUI path.

## Goals / Non-Goals

**Goals:**

- Ship actionable Lean-specific rules and a complete project that builds without Mathlib or third-party dependencies.
- Make the sample's version and toolchain assumptions reproducible while leaving consumer project versions authoritative.
- Verify metadata, catalogs, CLI discovery, static GUI browsing, linking, unlinking, and unrelated configuration preservation from a packed consumer.

**Non-Goals:**

- Add a Lean registry or alter generic module discovery and GUI behavior.
- Install Lean or Lake, add Mathlib to the Augx package, or run Lean examples during GUI browsing.
- Add automatic context-refresh extension mappings or change the workspace version.

## Decisions

1. **Use the canonical directory and ID `coding-standards/lean`.** Keep the filesystem-safe module identity distinct from Q#. Put Lean search spellings and formalization tags in the manifest so the existing search index remains the only source of aliases.
2. **Pin a dependency-free example to Lean 4.37.1.** The official release listing dates this point release to 2026-12-17, with 4.38.0-rc1 listed separately; the module records that its example baseline is illustrative and not a consumer minimum. A mutable stable channel or a Mathlib dependency would make the small example less reproducible and unnecessarily expand its prerequisites.
3. **Keep Lean language and Mathlib advice separate.** The general rules use the Lean reference for language and Lake behavior. A clearly labeled Mathlib section points to its maintained style and naming guides and tells users to follow their selected Mathlib revision. Mathlib conventions are not stated as language requirements.
4. **Use flat rule files and a minimal Lake library.** Flat files match existing module loading and rule conventions. A standard library example demonstrates recursive definitions and induction without external packages. Browsing remains static.
5. **Extend existing regression boundaries.** Add focused source-level tests and the installed-package verifier's canonical ID, alias, file inventory, CLI, and scripted GUI checks. Generate `cli/MODULES.md` from discovered manifests and update the curated catalog and coding-standards index directly.

## Risks / Trade-offs

- **Lean may not be installed in the validation environment.** Check for existing Lean and Lake executables before running the sample; never install a toolchain for this task, and report compilation as unverified when unavailable.
- **Lean aliases could match Q# or unrelated modules.** Exercise each Lean spelling in source and packed-consumer searches and assert that the Q# ID is not returned.
- **A manifest or catalog may omit an example asset.** Compare the declared module inventory with recursive files and verify every declared asset in the installed package.
- **Self-inclusive character counts can drift.** Use the canonical Augx count utility, add a module-scoped LF attribute, and recalculate metadata and README counts to a fixed point before catalog generation.

## Migration Plan

No consumer configuration migration is required. Linking remains opt-in. Rollback consists of unlinking the module from consumers; removing the module files and its inventory entries reverses the repository change.
