# Packaging, Security, and Maintenance

## Declare package boundaries

- Keep package metadata, exposed modules, executables, tests, and benchmarks explicit in the project's chosen build system.
- Declare direct dependencies for modules and tools used by each component. Do not rely on a transitive package remaining available through another dependency.
- Constrain versions according to the repository's compatibility policy. Bounds should express tested support and avoid both accidental breakage and unjustified restrictions.
- Keep compiler-specific options in a conditional or component scope when they are not portable to every supported compiler or platform.
- Rebuild package source archives or binaries from a clean checkout in CI so undeclared local files do not become hidden requirements.

## Preserve compatibility intentionally

- Treat exposed types, constructors, functions, instances, command-line flags, and serialized forms as public contracts when downstream users depend on them.
- Run the project's compiler and dependency matrix before claiming compatibility. Test supported operating systems and backends where the code uses platform APIs or FFI.
- Introduce GHC extensions and package dependencies with a migration and support plan. A feature available in one new GHC release may not work on older supported compilers.
- Use release notes for API removals, behavior changes, and new requirements. Keep the changelog aligned with the project's release process.

## Document and secure the boundary

- Document public modules and commands with the project's Haddock and README conventions. Explain preconditions, error outcomes, resource ownership, and version requirements.
- Treat input from files, command lines, environment variables, and remote systems as untrusted. Parse it into validated domain types before use.
- Avoid logging credentials or sensitive payloads. Use the project's secret store and redaction policy.
- Avoid shell command construction from untrusted values. Prefer argument-vector process APIs and validate paths and filenames at the boundary.
- Review unsafe code, FFI, custom serialization, cryptography, and compiler plugins as explicit risk-bearing boundaries. Use maintained, reviewed libraries where appropriate and keep their version and threat assumptions documented.

## Maintain the build

- Keep compiler, package-manager, formatter, and test-tool upgrades reviewable. Check their release notes and run the complete supported matrix.
- Remove dependencies that are no longer needed, but confirm whether public APIs, generated files, or downstream components rely on them.
- Track deprecations from compiler warnings and library documentation. Replace them before a project drops the versions that still support them.
- Prefer reproducible commands in the repository's contributor docs. Do not assume contributors share a global GHC package database or user-wide configuration.

## References

See [sources.md](../sources.md) for Cabal package descriptions and GHC compiler guidance. Security guidance for a selected package, cryptographic library, FFI, or platform API must be checked against that project's own documentation.
