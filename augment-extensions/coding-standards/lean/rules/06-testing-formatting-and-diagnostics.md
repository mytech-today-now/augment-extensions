# Testing, formatting, and diagnostics

## Build through the project configuration

Use the Lean and Lake versions selected by the project. For a Lake workspace, `lake build` builds its configured default targets. `lake lean path/to/File.lean` builds imports before checking that file when the selected Lake version supports it. Direct `lean` invocations can miss package search paths or project options; use the project's documented command or the Lake environment for checks inside a workspace.

Run the configured project build from the workspace root:

```sh
lake build
```

`lake test` is useful only when the package defines a test runner. Inspect the Lake configuration and existing test setup before recommending it. A successful library build proves the declared targets compile, but does not by itself test runtime behavior or prove that theorem statements match their intended meaning.

## Keep formatting and lint commands project-specific

Check the repository's formatter, linter, and CI configuration rather than assuming every Lean project has the same tooling. Apply Mathlib's current formatting and lint workflow when contributing to Mathlib. Do not add a formatter or linter dependency to a project without an accepted need and a documented version.

Keep tests close to the supported interface. Include edge cases for executable code and focused examples for theorem statements. When proof automation or syntax extensions affect behavior, test both a representative successful use and important failure or ambiguity cases.

## Read diagnostics instead of guessing

Use `#check` to learn a declaration's type, `#print` to inspect it, and `#eval` only for executable evaluation while developing. Keep temporary commands out of public library files unless they are intentional documentation or regression checks. Check warning output and the exact file and line before changing imports, simplifier rules, or compiler options.

## Validate the configured matrix

Run the project's declared builds and tests across its supported Lean versions and targets when its CI promises that matrix. Keep the toolchain, package lock, and dependency revisions in sync. A local build on one version does not establish compatibility with other revisions or platforms.

## References

- [Lake build, test, and environment commands](https://lean-lang.org/doc/reference/latest/Build-Tools-and-Distribution/Lake/)
- [Lean toolchains managed by Elan](https://lean-lang.org/doc/reference/latest/Build-Tools-and-Distribution/Managing-Toolchains-with-Elan/)
- [Lean language reference](https://lean-lang.org/doc/reference/latest/)
- [Mathlib contribution workflow](https://mathlib.org/contribute/how-to-contribute.html)
