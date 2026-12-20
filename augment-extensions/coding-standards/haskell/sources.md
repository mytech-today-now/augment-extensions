# Haskell Sources

Official documentation consulted on 2026-12-20. Release and guide versions below are dated reference points. They are not module-wide minimums. Recheck the documentation version that matches the consuming project's compiler and package tools.

## Language definition

- [Haskell 2010 Language Report](https://www.haskell.org/onlinereport/haskell2010/) - Language syntax, modules, types, expressions, and the standard libraries in the Haskell 2010 report.
- [Haskell documentation portal](https://www.haskell.org/documentation/) - Official Haskell documentation index and links to the language report, GHC, Cabal, Haddock, and library documentation.
- [Haddock User Guide](https://haskell-haddock.readthedocs.io/latest/) - Haddock API documentation comments, source markup, and documentation generation.

## Compiler and runtime

- [GHC 9.14.2 release announcement](https://www.haskell.org/ghc/blog/20261201-ghc-9.14.2-released.html) - Release date and release-specific notes. Checked 2026-12-20.
- [GHC 9.14.2 User's Guide](https://downloads.haskell.org/ghc/9.14.2/docs/users_guide/) - Compiler options, warnings, language extensions, runtime behavior, profiling, concurrency, and STM. Match the guide to the compiler used by the project.
- [GHC warning options](https://downloads.haskell.org/ghc/9.14.2/docs/users_guide/using-warnings.html) - Warning groups and promotion of selected warnings to errors. Warning sets can change by GHC release.
- [GHC profiling](https://downloads.haskell.org/ghc/9.14.2/docs/users_guide/profiling.html) - Profiling workflows for measuring execution and heap behavior.

## Package descriptions and builds

- [Cabal User's Guide](https://cabal.readthedocs.io/en/stable/) - Cabal package, project, build, test, documentation, and dependency guidance. The stable guide was version 3.18.2.0 when checked.
- [Cabal package description file](https://cabal.readthedocs.io/en/stable/cabal-package-description-file.html) - Package components, declared dependencies, language editions, extensions, and compiler options.
- [Cabal project description file](https://cabal.readthedocs.io/en/stable/cabal-project-description-file.html) - Project-level package selection and build configuration.

## Application

Compiler-specific extensions, flag names, package fields, and runtime behavior are documented in the matching version of the GHC User's Guide and Cabal User's Guide. The Haskell 2010 report is not a specification of every GHC extension. Test claims and library behavior against the actual library documentation selected by the project.
