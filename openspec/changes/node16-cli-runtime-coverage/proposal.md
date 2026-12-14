# Proposal

## Why

The package advertises Node.js 16 as its minimum, while the Node 16 CI job currently checks only sync watch. Consumers therefore lack release evidence for a build and ordinary packaged CLI commands on the declared minimum. Issue 19 adds that evidence without changing the engine policy or the modern release matrix.

## What Changes

- Build the CLI on Node 16 after installing the locked development dependencies on the existing setup runtime.
- Extend the disposable packed-consumer checks to cover initialization and MCP endpoint validation, including exit status and preservation of existing fixture data.
- Keep the existing Node 16 sync-watch smoke and the Node 22, 24, and 26 release matrix.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- ci-release-validation: require build and representative packaged CLI checks on Node 16 for Linux and Windows while retaining the modern matrix.

## Impact

Affected files include .github/workflows/release-validation.yml, scripts/verify-gui-package.cjs, scripts/test-sync-watch-runtime.cjs, and the CI release validation specification. No runtime dependency or engine policy change is proposed. The tracking record is bd-m0po.
