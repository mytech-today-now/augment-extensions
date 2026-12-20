# Haskell Examples

These files are static source for inspection. `augx gui` and `augx show` display them without compiling or executing Haskell.

## Contents and language baseline

- `quantity-cli.cabal` and `cabal.project` define a small local package with a library, executable, and dependency-free test suite.
- `src/Quantity.hs` keeps a positive-integer invariant behind a smart constructor and exposes a small total API.
- `app/Main.hs` parses command-line input at the IO boundary, validates it, and reports an error without a partial `read`.
- `test/Main.hs` checks successful construction, rejected values, and addition using only `base`.

The Haskell source uses Haskell 2010 syntax and the package description declares `base >= 4.12 && < 5`. That example range is a package constraint, not a promise that this module or every consuming project supports every compiler that may provide a matching `base`. The consuming project's compiler pin, package solver, platforms, and CI remain authoritative.

## Build and run

With a compatible GHC and `cabal-install` already selected by your environment, run from this directory:

```sh
cabal build all
cabal test all
cabal run quantity-cli -- 12
```

The expected command output is `12`. A non-integer, zero, negative value, or incorrect number of arguments exits with a diagnostic. The test suite exits nonzero when an assertion fails.

To inspect the components without a package solver, compile from this directory with GHC using the package's source paths and dependency constraints. Use the project's actual supported compiler. Do not interpret this documentation as evidence that the examples were compiled in the current checkout.
