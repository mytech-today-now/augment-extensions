# Lua Examples

These examples use only standard Lua 5.4 and 5.5 language and library features. They do not use LuaJIT, Luau, third-party packages, network services, or project-specific host APIs.

## Prerequisites

- A standard Lua 5.4 or 5.5 interpreter available as `lua` on `PATH`.
- `luac` from the same Lua distribution for syntax-only checks. If the distribution does not include `luac`, use its matching compiler command or the project's configured checker.
- No package installation is required.

Run commands from this directory:

```bash
lua -v
luac -p catalog.lua test_catalog.lua safe_file_count.lua cooperative_scheduler.lua
lua test_catalog.lua
lua cooperative_scheduler.lua
lua safe_file_count.lua README.md
```

`safe_file_count.lua` reads only the path passed on its command line. Choose a file the current user is allowed to read. The example does not validate an application's filesystem policy.

## Files

- **catalog.lua** - A module with validated record construction, unique identifiers, lookup, and defensive list copies.
- **test_catalog.lua** - Dependency-free checks for valid and invalid records and mutation isolation.
- **safe_file_count.lua** - A command-line example using a Lua 5.4 to-be-closed file handle.
- **cooperative_scheduler.lua** - A small round-robin scheduler that resumes local coroutines cooperatively.

Linking the module exposes these files as static guidance only. Augx does not execute them or install an interpreter.
