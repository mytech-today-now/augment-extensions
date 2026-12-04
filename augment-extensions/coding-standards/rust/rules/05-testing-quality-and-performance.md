# Testing, quality, and performance

## Test behavior and boundaries

- Put focused unit tests beside the code when useful. Use integration tests for crate boundaries, public behavior, command-line behavior, and real external interfaces.
- Cover success, invalid input, empty values, boundaries, error propagation, and compatibility behavior. Keep tests deterministic and isolate filesystem, clock, network, and process state.
- Use doctests for public examples when the documentation promises compilable snippets. Keep example dependencies and feature requirements explicit.
- Run the project's supported workspace and feature matrix. A default-feature pass does not prove optional features or all targets work.

## Format and lint consistently

Use the project's toolchain and configuration. Common checks are:

```bash
cargo fmt --all -- --check
cargo test --workspace
cargo clippy --workspace --all-targets -- -D warnings
```

If the project has mutually exclusive features, test its declared feature combinations instead of blindly enabling `--all-features`. Clippy's default groups are usually a useful starting point. Review stricter lint groups individually because some contain opinionated or conflicting restrictions. See the [Clippy documentation](https://doc.rust-lang.org/clippy/).

## Review dependencies and inputs

- Keep dependencies to the minimum needed capability. Review provenance, license, maintenance, advisory history, feature defaults, target support, and MSRV before adoption or upgrade.
- Follow the repository's lockfile and registry policy. Review lockfile changes and build scripts; do not execute untrusted build scripts or binaries as part of source review.
- Treat file paths, environment values, network data, serialized input, and FFI values as untrusted. Enforce size limits and validate before allocating large buffers or mutating state.
- Do not log credentials, tokens, private input, or sensitive error payloads. Preserve useful diagnostics while redacting secrets at the correct boundary.

## Document and measure

- Explain non-obvious invariants, public contracts, safety requirements, and project-specific feature combinations. Keep comments synchronized with behavior.
- Profile representative workloads before optimizing. Record the input, build mode, target, and measurement method so the result can be repeated.
- Prefer simple safe code until measurements show a real bottleneck. Recheck correctness, allocations, and supported targets after optimization.
- Keep Cargo, rustc, rustfmt, Clippy, dependency, and target versions consistent with the project's declared toolchain policy.
