# Design

## Context

The module loader recursively discovers `module.json` files, and the GUI derives its coding-standards category, search, details, static asset browse, link, and unlink flows from discovered manifests. Installed-package verification separately maintains explicit expected and requested module inventories. See `proposal.md` and the capability deltas for the user-facing contract.

## Goals / Non-Goals

**Goals:**

- Fit Scala guidance into the existing manifest, inventory, count, catalog, and packaging conventions.
- Keep Scala 2.13-compatible examples separate from Scala 3-only language features.
- Verify the normal CLI and GUI lifecycle and the installed package outside the source checkout.

**Non-Goals:**

- Add Scala-specific GUI code, discovery registries, dependencies, or runtime setup.
- Add source-extension inference, a framework-specific module, or a required build tool.
- Install Scala tooling as part of module discovery or browsing.

## Decisions

### Use the generic manifest-driven GUI

Add a valid `coding-standards/scala` manifest and verify it through existing discovery and GUI APIs. The manifest is the only source for identity and searchable tags. Add Scala to the package verifier's explicit expected and coding-standards arrays because those arrays are intentionally maintained assertions, not discovery registries.

**Alternative considered:** Add Scala cases to the GUI menu or module manager. This duplicates manifest metadata and is unnecessary because existing GUI behavior already accepts newly discovered coding-standards modules.

### Keep version-specific examples separate

Provide a shared Scala 2.13-compatible example and a clearly labeled Scala 3 example for syntax and type features that do not exist in Scala 2.13. Cite official Scala documentation and identify the checked release snapshot in the source list. In all rules, let the consuming project's pinned compiler, build, runtime, and support matrix decide which features are usable.

**Alternative considered:** Present Scala 3 syntax as the default for all Scala projects. That would make the module misleading for active Scala 2.13 codebases.

### Keep module examples static and dependency-light

Store examples as source files with exact file inventories and a short guide describing available local compile commands. Do not bundle a Scala toolchain, build wrapper, network-dependent library, or framework fixture in the module.

**Alternative considered:** Add a second build system for the examples. Existing users can validate the files with their configured Scala toolchain, and a dedicated build system would add dependencies and version policy unrelated to the module manager.

### Extend only maintained indexes and verification

Regenerate `cli/MODULES.md` through the canonical catalog command. Add the module to the curated module index, README module inventory, coding-standards specification index, the terminal-manager capability inventory, and coordination records. Do not alter workspace or package versions.

## Risks / Trade-offs

- **Scala documentation and release names can change** → record the checked date and direct official URLs, and keep consumer version declarations authoritative.
- **Scala 2 and Scala 3 source syntax differs** → separate version-specific examples and exercise each with the toolchain when available.
- **The package verifier uses explicit inventory arrays** → add Scala to both arrays and run a fresh packed-consumer verification.
- **The checkout contains unrelated active changes** → preserve their files and edit shared indexes additively.

## Migration Plan

No runtime or data migration is needed. Existing projects can discover and link the new module after installing a package that contains it. Rollback consists of removing the Scala module and its Scala-specific catalog, specification, coordination, and verifier entries.
