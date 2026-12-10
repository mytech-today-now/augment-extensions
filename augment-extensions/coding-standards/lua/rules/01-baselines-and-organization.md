# Project Baselines and Organization

Choose a runtime contract before choosing syntax. Lua version labels are not a substitute for checking the embedded runtime, build configuration, loaded libraries, and host-provided APIs.

## Version policy

- For this module, standard Lua 5.4 and 5.5 are in scope. Examples use their shared subset and should be checked on every runtime declared by the consuming project.
- As checked on 2026-12-09, the official version history lists Lua 5.5.1 and Lua 5.4.9 as the current releases in those versions. Treat that as a dated snapshot. Check the official version history again when a project selects or updates a runtime.
- Lua 5.1, 5.2, and 5.3 remain relevant for embedded hosts and older applications. Apply the version notes in these rules before using syntax, libraries, or module behavior across those versions.
- LuaJIT and Luau are not interchangeable labels for standard Lua. See the separate compatibility notes in the README.
- A host may compile Lua with different integer widths, number representations, libraries, search paths, or C API options. Record these choices in the project's build and deployment documentation.

## Structure and naming

- Keep executable modules small and cohesive. Give one module one public responsibility and return an explicit API table.
- Use lowercase snake case for local variables and functions, uppercase names for conventional constants, and descriptive module names. Match an existing project convention when one is already established.
- Use `local` for implementation details. Treat a global name as a shared process-wide interface that requires deliberate ownership and documentation.
- Separate application logic from host adapters. Put filesystem, process, event-loop, and C bindings behind small functions so the core can be tested with controlled inputs.
- Document the expected Lua version, host runtime, optional libraries, error behavior, and supported platforms at the project boundary.

```lua
local function normalize_name(value)
    if type(value) ~= "string" then
        return nil, "name must be a string"
    end

    local normalized = value:match("^%s*(.-)%s*$")
    if normalized == "" then
        return nil, "name must not be empty"
    end

    return normalized
end

return {
    normalize_name = normalize_name,
}
```

## Version-sensitive syntax

- Lua 5.2 changed the handling of globals to the lexical `_ENV` model. Code using `getfenv`, `setfenv`, or `loadstring` from Lua 5.1 needs a deliberate compatibility plan.
- Lua 5.3 introduced integer values and bitwise operators. Do not assume that integer overflow, bitwise operators, or the `utf8` library behave the same in Lua 5.1 or 5.2.
- Lua 5.4 added `const` and `<close>` local attributes, `coroutine.close`, and a generational garbage collector mode. A 5.3 parser cannot accept these local attributes.
- Lua 5.5 adds global declarations, named vararg tables, read-only for-loop variables, and `table.create`. Keep these features out of shared code if the minimum remains 5.4.
- Do not use precompiled bytecode as a portable artifact across Lua versions. Check the official version history and the matching manual before changing the bytecode or embedded-runtime contract.

## Tooling baseline

Use the interpreter and compiler that match the project's declared runtime. `luac -p file.lua` checks syntax for that compiler when `luac` is included. A syntax check does not validate host libraries or runtime behavior. Select a formatter, linter, test framework, and package workflow only when the project needs them, and pin their versions in project configuration.
