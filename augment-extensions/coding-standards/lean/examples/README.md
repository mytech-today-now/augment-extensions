# Lean example project

This is a dependency-free Lean 4 Lake library. It demonstrates a terminating recursive definition, a small theorem, and induction over a list. The source uses Lean's core library and does not import Mathlib.

## Assumptions

- Lean toolchain: `leanprover/lean4:v4.37.1`, pinned in `lean-toolchain`.
- Lake: the version distributed with that Lean toolchain.
- External packages: none.
- Test runner: none is configured; the example is checked as a library build.
- Platform: any platform supported by the pinned Lean toolchain.

Lean 4.37.1 is a point release published on 2026-12-17. This pin is a reproducible example baseline, not a minimum version for consuming projects. Follow each consumer's own toolchain and dependency configuration. Opening or linking this module does not install Lean or run these files.

## Run

From this directory, with the pinned toolchain already installed, run:

```sh
lake build
```

Elan may download a missing toolchain when a Lean command runs. Do not treat that download as part of linking or browsing this Augx module.
