# Project Baselines and Organization

## Declare the language and toolchain

- Find the project's compiler pin and supported compiler matrix before selecting syntax or APIs. Check the package file, lock or freeze files, CI, release workflow, and contributor documentation together.
- Declare the language edition for every Cabal component with `default-language`. In other build systems, use the equivalent project-owned setting. Haskell 2010 is a portable language edition, while GHC editions and extensions are compiler-specific.
- Enable required GHC extensions in the package component or module that needs them. Prefer narrow, reviewable declarations. Do not silently depend on extensions enabled only by one developer's GHCi configuration.
- Keep compiler, `base`, package-manager, and third-party dependency constraints consistent. The `base` version normally moves with GHC, so verify the actual package bounds against every supported compiler.
- Pin tools in the project's existing mechanism. Cabal, Stack, Nix, and other reproducible setups are alternatives chosen by the repository, not simultaneous requirements.

## Organize modules around responsibilities

- Give modules stable names that match their source paths, such as `Data.Catalog.Item` in `Data/Catalog/Item.hs`. Use the build tool's declared source roots rather than relying on the current directory.
- Separate domain types and pure transformations from command-line parsing, environment access, networking, and persistence. Keep `Main` small enough to show the program's control flow.
- Split a large module when it hides separate concepts or creates dependency tangles. Do not split solely to reach a line count.
- Review public exports. A concise export list makes the supported API visible and lets internal helpers change without becoming accidental contracts.
- Put test and benchmark modules in their declared components. Keep test-only dependencies out of the production library component where the build tool permits it.

## Make formatting and warning policy repeatable

- Use the repository's chosen formatter and formatter version. If none exists, agree on one before introducing a large style rewrite. Keep layout and naming consistent with neighboring modules.
- Enable a useful baseline of compiler warnings in the project's build configuration. For GHC projects, `-Wall` is a common starting point, but the exact warning set depends on the pinned GHC version.
- Fix warnings that reveal incomplete patterns, unused bindings, suspicious defaults, or deprecated APIs. Suppress a specific warning only with a narrow scope and a reason that explains the accepted tradeoff.
- Adopt `-Werror` only when the team controls the compiler matrix and can update the policy with compiler upgrades. New GHC releases can add warnings, so an unconditional all-warning error policy may break an otherwise valid build.
- Keep local developer commands and CI commands aligned. A successful GHCi load is not a substitute for the configured package build.

## Example

Prefer declaring language assumptions in the component:

```cabal
library
  exposed-modules:    Catalog.Item
  hs-source-dirs:     src
  build-depends:      base >= 4.12 && < 5
  default-language:  Haskell2010
  ghc-options:        -Wall
```

This is an example baseline, not a universal dependency bound. Check the syntax and fields supported by the project's Cabal specification.

## References

See [sources.md](../sources.md) for the Haskell 2010 report, GHC User's Guide, warning options, and Cabal package-description documentation.
