# Proposal

## Why

The root package declares `@mytechtoday/augment-extensions` as a runtime dependency on `^3.8.0`. Source inspection found no self-package imports, while the installed dependency tree resolves an older copy, increasing the dependency graph without providing an observed runtime need.

## What Changes

- Remove the package's self-reference from runtime dependencies and regenerate the npm lockfile with npm.
- Add a packed-consumer regression assertion that rejects a package manifest declaring itself as a runtime dependency.
- Verify the build, packed files, dependency tree, and CLI from a clean packed consumer.

## Capabilities

### New Capabilities

- `package-distribution`: Runtime package metadata and clean packed consumers do not install Augx as a dependency of itself.

### Modified Capabilities

None.

## Impact

The change affects `package.json`, `package-lock.json`, and the existing packed GUI package verifier. Package version, CLI entry points, package file list, and CLI behavior remain unchanged. Related Beads task: `bd-uoit`.
