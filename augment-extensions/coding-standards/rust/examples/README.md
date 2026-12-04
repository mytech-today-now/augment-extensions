# Rust example crate

This dependency-free library demonstrates validation at an API boundary, owned keys, borrowed lookups, checked arithmetic, a typed error enum, and unit tests.

## Assumptions

- Cargo package edition: 2021.
- Declared MSRV: Rust 1.70.
- Dependencies: standard library only.
- Platform: any target supported by the installed toolchain; the example uses no OS-specific APIs.
- The example baseline is local to this fixture. A consuming project must follow its own edition, compiler, target, and MSRV configuration.

## Run

From this directory, with Rust and Cargo already installed:

```bash
cargo test --offline
```

The offline flag makes the no-download dependency assumption explicit. Opening or linking this source through Augx does not run it.
