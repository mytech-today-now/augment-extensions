# Lua Coding Standards

Project-agnostic coding guidance for standard Lua, with version-sensitive behavior and dialect boundaries made explicit.

## Overview

This module targets standard Lua 5.4 and 5.5 as defined by the official Lua reference manuals. Its examples use the Lua 5.4-compatible subset and are intended to work with standard Lua 5.4 and 5.5 runtimes. The latest releases checked on 2026-12-09 are Lua 5.5.1 and Lua 5.4.9. These release numbers are a dated snapshot, not a promise that every host or embedded build ships those versions.

The consuming project's runtime range, compile-time configuration, libraries, and platform support remain authoritative. The rules call out relevant differences from Lua 5.1, 5.2, and 5.3. LuaJIT 2.1 is covered only in a separate compatibility track centered on its Lua 5.1 API and ABI. Luau is a distinct Lua-derived language and is outside this module's standard Lua scope.

Linking this module makes static guidance available to Augx. It does not install, configure, or execute a Lua runtime or any example.

## Key Benefits

- Distinguishes the Lua 5.1 environment model, Lua 5.2 module and library changes, Lua 5.3 integer and bitwise features, Lua 5.4 resource closing, and Lua 5.5 additions.
- Gives practical guidance for tables, sequences, module interfaces, errors, coroutines, memory, security, embedding, and testing.
- Includes complete local examples without external packages or network access.

## Installation

```bash
augx link coding-standards/lua
```

This links guidance into a project. It does not install or run Lua, LuaJIT, or Luau.

## Usage

Search, browse, and inspect the static guidance with Augx:

```bash
augx search lua
augx show coding-standards/lua README.md
augx gui
```

Run the dependency-free examples with a standard Lua 5.4 or 5.5 interpreter by following [examples/README.md](examples/README.md).

## Contents

### Rules

- **01-baselines-and-organization.md** - Version policy, project structure, naming, and source compatibility.
- **02-scope-functions-and-apis.md** - Lexical scope, closures, function contracts, and public APIs.
- **03-tables-collections-and-iteration.md** - Tables, sequences, maps, iteration, and ordering.
- **04-modules-environments-and-metatables.md** - `require`, package paths, environments, and deliberate metatables.
- **05-errors-and-resource-lifecycle.md** - Error contracts, protected calls, and resource cleanup.
- **06-coroutines-memory-and-performance.md** - Cooperative coroutines, garbage collection, measurement, and performance.
- **07-security-and-untrusted-code.md** - Executable chunks, standard libraries, process and filesystem boundaries, and sandbox limits.
- **08-testing-c-api-and-tooling.md** - Tests, documentation, formatting, C API and foreign-function boundaries, and dependencies.

### Examples

See [examples/README.md](examples/README.md) for prerequisites and exact commands.

- **catalog.lua** and **test_catalog.lua** - A validated module API with defensive copies and offline tests.
- **safe_file_count.lua** - A Lua 5.4 to-be-closed file handle and an explicit command-line input boundary.
- **cooperative_scheduler.lua** - A small round-robin coroutine scheduler that demonstrates cooperative execution.

## Version and Dialect Policy

| Target | Module guidance |
|---|---|
| Standard Lua 5.4 | Baseline for examples and guidance. Check the consumer's exact patch and build configuration. |
| Standard Lua 5.5 | In scope. Avoid 5.5-only syntax or library features when a project still supports 5.4. |
| Lua 5.1 through 5.3 | Historical differences are labeled to help maintain compatibility. These versions are not the examples baseline. |
| LuaJIT 2.1 | Separate optional compatibility track. Verify the actual LuaJIT build, enabled compatibility flags, extensions, and FFI use. |
| Luau | Out of scope. Consult its own language and compatibility documentation. |

## Validation

From the examples directory, with standard Lua 5.4 or 5.5 already installed and available on `PATH`:

```bash
lua -v
luac -p catalog.lua test_catalog.lua safe_file_count.lua cooperative_scheduler.lua
lua test_catalog.lua
lua cooperative_scheduler.lua
```

Some binary distributions do not place `luac` on `PATH`; in that case run each file with the matching compiler executable supplied by the distribution or validate it with the project's configured toolchain. These commands are instructions for consumers. Augx does not run them when the module is linked or browsed.

## Character Count

The verified recursive character count is 42,892 characters. This includes all files, including both manifests and this README.

## Version

1.0.0

## Sources

Official language and compatibility sources, including the date checked, are listed in [sources.md](sources.md).
