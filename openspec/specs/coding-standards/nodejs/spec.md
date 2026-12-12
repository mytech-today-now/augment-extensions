# Node.js Coding Standards Specification

## Purpose

Provides project-agnostic Node.js runtime and server-side coding guidance while leaving the consuming project's supported runtime, package manager, architecture, and framework choices authoritative.

## Requirements

### Requirement: Node.js guidance follows the consumer's runtime baseline

The module SHALL require engineers to inspect the consumer's declared Node.js engine range, lockfile and package-manager constraints, CI runtime matrix, deployment targets, and native dependency support before selecting APIs. It SHALL explain current Active and Maintenance LTS guidance with dated official references and SHALL NOT impose a universal Node.js minimum or infer consumer support from the Augx CLI's own engine declaration.

#### Scenario: Work in a project with a pinned Node.js range
- **GIVEN** a project declares a Node.js engine range and tests on specific runtime versions
- **WHEN** an engineer applies module guidance
- **THEN** those project constraints determine the permitted APIs and compatibility checks
- **AND** newer runtime APIs are identified as conditional until the project baseline supports them

### Requirement: Node.js packages declare unambiguous module and public API boundaries

The module SHALL explain package-scoped `type`, `.mjs` and `.cjs` overrides, CommonJS and ECMAScript module behavior, package entry points, and the effects of `exports` and conditional exports. It SHALL require projects to follow their established module system and to test every intentionally supported import or require entry point.

#### Scenario: Add a package entry point
- **GIVEN** a package publishes an entry point or subpath
- **WHEN** its manifest or module files change
- **THEN** module format and supported public paths remain explicit and tested
- **AND** private implementation paths are not accidentally exposed

### Requirement: Asynchronous work and resources have clear ownership

The module SHALL guide engineers to await or return promises, propagate failures, handle event-emitter errors, respect cancellation and stream backpressure, and avoid blocking the event loop with unbounded CPU work. It SHALL require timers, listeners, streams, sockets, child processes, and workers to be cleaned up by their owning lifecycle.

#### Scenario: Replace an in-flight operation
- **GIVEN** asynchronous work may be replaced or outlive its caller
- **WHEN** cancellation, shutdown, or newer work makes it obsolete
- **THEN** the operation is aborted, drained, or safely ignored and owned resources are released
- **AND** a rejection is observed by an appropriate boundary

### Requirement: Runtime boundaries validate untrusted input and contain process effects

The module SHALL require runtime validation of external data, bounded filesystem and stream handling, safe path resolution, controlled environment and secret use, and fixed executable plus argument-array subprocess invocation where shell interpretation is unnecessary. It SHALL require shell-enabled execution and arbitrary code evaluation to be justified, bounded, and reviewed as explicit trust boundaries.

#### Scenario: Process untrusted path or command input
- **GIVEN** a path, command argument, environment value, or file content comes from an untrusted source
- **WHEN** Node.js code uses filesystem or child-process APIs
- **THEN** it validates the value against an allowlist or schema and bounds the operation
- **AND** it does not concatenate untrusted input into a shell command or log secrets

### Requirement: Errors, configuration, diagnostics, and shutdown are deliberate

The module SHALL guide meaningful Error propagation, stable error codes at boundaries, sanitized public messages, validated environment configuration, redacted diagnostics, and graceful process shutdown. It SHALL state that process-wide uncaught-exception handlers are not a general recovery mechanism and SHALL discourage immediate `process.exit()` when buffered output or cleanup may be pending.

#### Scenario: Handle an unrecoverable process error
- **GIVEN** the process encounters an error it cannot safely recover from
- **WHEN** the top-level boundary receives the failure
- **THEN** it records a redacted diagnostic, completes bounded cleanup where possible, and exits with an accurate status
- **AND** it does not continue normal service in a potentially corrupted state

### Requirement: Node.js tests and operations use the consumer's tooling

The module SHALL require focused deterministic tests for runtime boundaries, asynchronous success and failure, and process lifecycle behavior using the consumer's configured test framework. It SHALL treat the built-in Node.js test runner as an option only when supported by the consumer's declared runtime. Logging, metrics, profiling, and performance optimization SHALL be proportionate, privacy-aware, and evidence-based.

#### Scenario: Add a runtime-sensitive behavior
- **GIVEN** a behavior depends on a Node.js version, operating system, timing, stream, or subprocess
- **WHEN** the code or its tests change
- **THEN** the relevant supported runtime and platform behavior is verified with isolated deterministic checks
- **AND** diagnostics and performance measurements exclude secrets and avoid unsupported claims

### Requirement: Node.js examples remain safe and statically browsable

The module SHALL include complete static examples for package/module boundaries, asynchronous resource ownership, and safe filesystem or child-process use. Examples SHALL declare their prerequisites, avoid real credentials, destructive operations, live services, and unexplained external dependencies, and SHALL be displayed as source without execution during discovery or browsing.

#### Scenario: Browse Node.js examples in the GUI
- **GIVEN** a user opens a declared Node.js example through the module browser
- **WHEN** the example is displayed
- **THEN** the exact source is shown as static text and no example code runs
- **AND** its runtime baseline and validation limits are documented
