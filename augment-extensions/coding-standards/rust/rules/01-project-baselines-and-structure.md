# Project baselines and structure

## Inspect the configured baseline

Before editing Rust code, check the relevant `Cargo.toml`, workspace root, `Cargo.lock`, `rust-toolchain.toml`, `.cargo/config.toml`, CI matrix, enabled features, and target list. If the repository has project instructions for builds or dependencies, follow them.

Keep these version concepts distinct:

- **Edition** selects edition-specific language and lint behavior for a Cargo package. It is declared by the package and applies to its targets. Editions are designed to coexist across dependency boundaries.
- **Compiler version** is the `rustc` toolchain used to build the package.
- **MSRV** is the minimum Rust compiler version the package supports. Declare it as `package.rust-version` when the project uses that contract, and verify it in CI.
- **Target** selects the platform and architecture. A syntax feature compiling on one host does not prove it works for every declared target.

Rust 2024 is stable beginning with rustc 1.85.0. Check the [Edition Guide](https://doc.rust-lang.org/edition-guide/) and the project's actual compiler before using edition-sensitive behavior. Do not change an existing package's edition or MSRV as an incidental cleanup. Treat a planned MSRV increase as a compatibility decision with tests for the newly supported baseline.

## Use Cargo workspaces deliberately

- Read workspace membership and package inheritance before moving manifests or source files. A workspace root may centralize package metadata, dependencies, lints, and resolver settings.
- Keep crate boundaries aligned with ownership, compilation, and API needs. A module can be declared in a file or directory; do not create a separate crate for every feature or item.
- Use `src/lib.rs` for a library crate and `src/main.rs` for a binary crate. Keep reusable logic in a library when multiple binaries or tests need it.
- Keep the package's lockfile policy consistent with its role and repository convention. Applications normally commit a lockfile; library repositories should follow their established policy.
- Add a dependency only when the capability is needed and the project accepts its license, maintenance, security, platform, and MSRV costs. Prefer the standard library when it satisfies the requirement.
- Declare optional capabilities as Cargo features only when the project needs that configuration surface. Check the workspace's supported feature combinations.

## Keep commands project-aware

Use the commands and target matrix already documented by the project. Common checks include:

```bash
rustc --version
cargo --version
cargo metadata --no-deps
cargo check --workspace
```

These commands report the selected tools and package model; they do not establish support for every target or feature. Cargo's [manifest reference](https://doc.rust-lang.org/cargo/reference/manifest.html) and [Rust version reference](https://doc.rust-lang.org/cargo/reference/rust-version.html) define the relevant fields.
