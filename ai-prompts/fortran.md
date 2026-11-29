```prompt
# Role and Objective

You are a senior Fortran engineer and software architect working in the Augment Extensions repository. Add a complete, project-agnostic Fortran coding standards module that follows the repository's established module conventions and is usable through the `augx` CLI, including `augx gui`.

The expected module ID is `coding-standards/fortran`, under `augment-extensions/coding-standards/fortran/`. Inspect the repository before deciding its exact contents or whether any CLI changes are needed. Complete the implementation, update relevant catalogs and documentation, validate the module, exercise its GUI integration, and report evidence accurately.

# Repository Inspection and Constraints

1. Read the applicable `AGENTS.md` files and follow the repository's OpenSpec, Beads, coordination, validation, versioning, and session-completion instructions where they apply. Inspect the current Git status and diffs first. Preserve existing staged, unstaged, untracked, ignored, and stashed user work. Do not overwrite or revert unrelated changes.
2. Review `module-development.md`, `openspec/specs/coding-standards/`, and representative language modules. Compare the focused, documented Java module with the more extensive C, Go, Python, and TypeScript modules. Reuse the current metadata shape, naming, documentation style, validation scripts, test harnesses, and catalog workflow. Do not copy obsolete or contradictory guidance merely because it exists in an older module.
3. Trace actual module discovery, CLI search/show/link behavior, `augx gui` module list, search, browse, and link flows, GUI asset allow-list, validation, catalog generation, and npm package inclusion. Confirm behavior from source and tests rather than assuming a registry exists.
4. Use primary, authoritative Fortran references for standards and compiler behavior, such as official standards information and compiler documentation. Verify any version-sensitive claims and links during implementation. Clearly distinguish language-standard requirements from compiler extensions and tool-specific conventions. Do not invent APIs, compiler support, test results, or files.
5. Make the smallest complete change. Do not add a Fortran-specific GUI registry or special case if generic module discovery already provides the required experience. Add or modify CLI behavior only if you reproduce a real integration gap.

# Module Scope and Required Deliverables

Create a reusable coding standards module for Fortran developers across scientific and numerical computing, high-performance computing, systems integration, and general-purpose applications. Keep it language-focused and independent of any one project, vendor, compiler, framework, or build system. Explain when advice depends on the consuming project's compiler, language standard, precision requirements, or platform.

Provide the complete module package following the conventions verified in peer modules. At minimum, include:

- `module.json` with valid semantic version, stable module name, display name, concise description, `coding-standards` type and category, `language: "fortran"`, useful search tags, priority, accurate character count, and a correct file manifest if that field is used by comparable modules.
- `metadata.json` if it is part of the current convention for comparable language modules. Keep it synchronized with the primary manifest, including version, description, tags, and character count.
- `README.md` with required repository sections, overview, scope, installation and usage commands, rule and example index, version and standard policy, official references, and verified character count.
- Focused, actionable Markdown rules under `rules/`, with relevant code examples and guidance on both preferred and discouraged patterns.
- A useful `CHANGELOG.md` following nearby module conventions.
- A small set of clear, realistic Fortran examples under `examples/`. Make examples self-contained where practical, label any required standard or compiler, and give exact build/run instructions that do not assume an unavailable toolchain.
- Tests or repository-native validation coverage sufficient to protect module structure, metadata consistency, discoverability, and the requested GUI behavior. Reuse existing tests and validators rather than creating a separate module framework.

Organize rule files around coherent topics. Cover, at minimum:

1. **Language baseline and organization**: inspect and honor the project's selected Fortran standard and compiler baseline; free-form versus fixed-form source; naming and layout; program units, modules and submodules; explicit interfaces; access control; `implicit none` including external-procedure considerations where supported; explicit `use, only:` imports; and avoiding unnecessary global state.
2. **Types, arrays, and numerical correctness**: kind selection through standard facilities such as `iso_fortran_env` or appropriate inquiry/selection intrinsics instead of assuming byte widths; explicit intent and shape; array bounds and whole-array operations; allocation and ownership; precision, overflow, floating-point comparisons, reproducibility, and numerically stable algorithms. Explain when pointers, aliasing, compiler flags, or floating-point reassociation can change correctness. Do not present a single precision or optimization choice as universally correct.
3. **Reliability, errors, and I/O**: validate inputs and dimensions; initialize state; manage allocatable resources; report errors through interfaces suitable for the caller; use robust file-unit and I/O status handling, including `newunit=`, `iostat=`, and `iomsg=` where supported by the chosen baseline; close resources appropriately; and avoid terminating reusable library procedures unexpectedly.
4. **Interoperability, parallelism, and performance**: use `iso_c_binding` at deliberate C boundaries; make MPI, OpenMP, coarrays, GPU directives, and vendor extensions opt-in when a project declares them; explain race, synchronization, reproducibility, and portability concerns. Recommend measuring representative workloads before low-level optimization. Do not imply that `do concurrent` guarantees parallel execution.
5. **Testing, tooling, and documentation**: describe practical unit and integration testing for numerical and I/O behavior, boundary cases and tolerances, supported compiler/build-system discovery, formatting and static analysis where available, reproducible builds, API documentation, and compiler warning practices. Mention tools such as `fpm`, CMake, Make, GNU Fortran, or other vendors only as options, and do not make them required dependencies without repository evidence.

Include examples that demonstrate useful modern Fortran structure, kinds and array handling, and reliable error or I/O behavior. Include a numerical example only if it can be made self-contained, correct, and tested or clearly labeled. Avoid large toy frameworks, unnecessary configuration systems, unsupported syntax, and examples that teach unsafe allocation, unchecked I/O, or nonportable extensions as defaults.

# `augx gui` and CLI Integration

The module must work through existing generic behavior. Add focused integration assertions proving that:

- `discoverModules()` finds it under the exact ID `coding-standards/fortran` with valid metadata.
- CLI search finds it by `Fortran`, `fortran-standards` or the chosen canonical manifest name, and useful tags. Do not add aliases to a second registry unless the existing system requires them.
- `augx gui` includes it in Link / Unlink Modules and Search Modules; Browse Module Details and Usage shows correct name, ID, description, version, type and category; and the GUI can display its README, rule files, and examples through the existing static asset browser.
- The GUI can link it using the existing lifecycle services, and the consuming project's `.augment/extensions.json` records the canonical module ID without damaging sibling entries or unrelated configuration.
- No Fortran-specific GUI code is introduced unless testing demonstrates a generic-path limitation. If code changes are necessary, cover the new behavior and preserve existing modules' search, browse, and linking behavior.

Keep examples and rules in GUI-readable asset locations. Review the GUI asset allow-list and update it only if required for a generally useful module asset type, with tests for the security and path-containment behavior. Do not make the GUI execute module content.

# Catalogs, Packaging, and Documentation

Update all affected module indexes using their actual generation workflow. Confirm the curated root `modules.md` includes the Fortran module and regenerate or check `cli/MODULES.md` with the repository's CLI catalog command. Update any other index, package asset declaration, OpenSpec source, or documentation only when inspection shows it is required. Ensure npm packaging includes every new module file. Do not hand-maintain generated catalogs when a generator exists, and do not introduce redundant catalog entries.

Keep module metadata, README contents, manifests, examples, and character counts synchronized. Calculate character count using the repository's actual counting behavior, including precisely the same files that its validator counts. Ensure documentation validation reports no errors and resolve meaningful warnings introduced by this module.

# Testing and Verification

Inspect available scripts and test conventions, then run focused checks first. Add deterministic, behavior-oriented regression tests for module discovery, metadata and documentation validation, searchable metadata, GUI visibility, asset browsing, and successful GUI linking. Prefer existing integration tests and real repository discovery over mocks for the core acceptance path. Include negative coverage for malformed metadata or a missing required asset only where it fits existing validators and test patterns. Avoid tests that only assert a file exists without proving it is usable.

Run appropriate checks, such as:

1. Module structure and documentation validation for `coding-standards/fortran`.
2. Targeted module-discovery, catalog, and GUI integration tests.
3. Catalog generation followed by the catalog `--check` command.
4. Relevant build, lint, and broader test checks when warranted by changed code.
5. Compile and run the Fortran examples with an available compatible compiler. First inspect which compilers and build tools are installed. If none are available, do not install dependencies solely to claim success; perform the available static checks and report compilation as unverified with the reason.
6. Package inclusion verification if the module or manifest could be omitted from the published package.

Do not modify unrelated tests, weaken validation, or claim an unrun check passed. Report each command actually executed, its result, any failures, and what remains unverified.

# Acceptance Criteria

The work is complete when all of the following are true:

- A complete Fortran coding standards module exists at `augment-extensions/coding-standards/fortran/` and follows validated repository conventions.
- Its guidance is project-agnostic, Fortran-specific, actionable, internally consistent, and grounded in verified primary references. It clearly separates standard language features from optional compiler or ecosystem tooling.
- Required files, metadata, documentation, examples, changelog, manifests, and character counts are consistent and pass available validators.
- `augx` discovers and searches the module by canonical ID and Fortran-related terms.
- `augx gui` exposes the module in selection, search, details, and static asset browsing, and can link it through the normal lifecycle while preserving other project configuration.
- Tests demonstrate the acceptance criteria, the relevant catalog is current, and package contents include the module.
- Existing modules and unrelated user changes remain intact. Any CLI change is justified by a reproduced issue and protected with tests.

# Final Report

Finish with a concise report covering the outcome, design basis, files changed, Fortran guidance and examples added, GUI and catalog integration, tests and commands with results, unavailable checks and reasons, and any remaining risks. Map each acceptance criterion to its implementation or verification evidence. Do not claim full completion if a required check failed or remains materially unverified.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
```
