# Toolchain, Lake, and organization

## Inspect the consuming project first

Before changing Lean code, inspect the project's `lean-toolchain`, `lakefile.lean` or `lakefile.toml`, `lake-manifest.json`, source layout, CI, and documented commands. Confirm which Lean and Lake versions the project pins and which packages the selected revision provides. Elan selects the toolchain from the project's toolchain file or configured override; a global default is only a fallback.

Do not infer compatibility from a recent online example or another project's toolchain. Verify syntax, standard-library declarations, tactics, and Lake options against the selected Lean release. Treat release channels such as `stable` as moving references. A project that needs repeatable builds should follow its repository policy for an exact toolchain pin and dependency lock.

The bundled sample pins `leanprover/lean4:v4.37.1`, a point release published on 2026-12-17. This is the sample's explicit baseline only. It is not a consuming-project minimum, and linking the module does not install the toolchain.

## Use Lake as the project boundary

Lake is Lean's build tool and package manager. Keep package configuration, library and executable targets, dependencies, and default build targets in the project's Lake configuration. Use the build entry points already defined by the repository rather than inventing a second build path.

Organize modules by responsibility and keep module names aligned with source paths. Put required imports at the top of a source file and import the narrowest public module that supplies the declarations used. Remove unused imports when the project's tooling supports checking them. Avoid relying on another imported module to re-export a declaration accidentally.

For example, keep the selected compiler and build target explicit:

```text
# lean-toolchain
leanprover/lean4:v4.37.1
```

```toml
name = "sample-project"
version = "0.1.0"
defaultTargets = ["Sample"]

[[lean_lib]]
name = "Sample"
```

Check dependency changes as source and supply-chain changes. For a new package, review its exact revision, transitive dependencies, maintenance, licensing, and build behavior. Do not add a package just to obtain a tactic or helper until you have checked the selected Lean or existing project libraries.

## Keep Mathlib optional and revision-aware

Lean's core library and Mathlib are separate. Do not write `import Mathlib` into a dependency-free example or imply that it is available in every Lean project. When a project uses Mathlib:

- Read the project's Mathlib requirement and `lake-manifest.json` to find the selected revision.
- Use the Lean toolchain expected by that exact Mathlib revision. Do not update Lean or Mathlib independently without building the workspace.
- Follow the maintained Mathlib style, naming, documentation, and contribution guides when editing Mathlib code.
- Prefer an existing Mathlib declaration when it expresses the needed result; import its narrow module when practical.

Mathlib's conventions are valuable within Mathlib projects, but they do not change Lean's language semantics or automatically apply to other libraries.

## References

- [Lean toolchain and project setup](https://lean-lang.org/doc/reference/latest/Build-Tools-and-Distribution/Managing-Toolchains-with-Elan/)
- [Lake packages and builds](https://lean-lang.org/doc/reference/latest/Build-Tools-and-Distribution/Lake/)
- [Mathlib usage](https://github.com/leanprover-community/mathlib4#readme)
- [Mathlib style guide](https://mathlib.org/contribute/style.html)
