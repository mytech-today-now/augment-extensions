# Scope, Functions, and APIs

Lua's lexical scope, multiple return values, closures, and dynamic tables make small explicit interfaces easier to reason about than implicit shared state.

## Keep names local

- Declare implementation names with `local`. A misspelled global can create or read shared state instead of failing at the point of use.
- Use a forward local declaration for local recursion or mutually recursive functions. A local function's name is not in scope in its own initializer in the same way as a prior declaration.
- Keep closures intentional. A closure retains captured values for as long as the function remains reachable; do not capture large mutable objects when a smaller value will do.
- In loops that create callbacks, test which loop values the target runtime captures. Capture a per-iteration local when callbacks must preserve separate values.

```lua
local function make_counter(start)
    local value = start or 0

    return function(step)
        value = value + (step or 1)
        return value
    end
end

local next_id = make_counter(100)
assert(next_id() == 101)
assert(next_id(3) == 104)
```

## Define function contracts

- Validate values at public boundaries. Check type, range, required fields, and whether `nil` is a valid value before mutating state.
- Return values consistently. For recoverable validation, return `nil, message` or a documented result structure. Reserve raised errors for violated programmer assumptions or failures that callers are expected to catch.
- Document multiple return values. Do not rely on an undocumented difference between an absent value and an explicit `nil`.
- Use `select("#", ...)` when preserving the count of varargs matters. A table cannot represent a sequence of values containing holes without an explicit length.
- Prefer named options tables for functions with several optional arguments. Reject unknown or mistyped options when silent fallback could hide a configuration error.
- Keep mutable inputs and outputs under a clear ownership contract. Copy at boundaries when callers must not mutate internal state.

```lua
local function make_point(options)
    if type(options) ~= "table" then
        return nil, "options must be a table"
    end
    if type(options.x) ~= "number" or type(options.y) ~= "number" then
        return nil, "x and y must be numbers"
    end

    return { x = options.x, y = options.y }
end

local point, message = make_point({ x = 4, y = 9 })
assert(point and point.x == 4, message)
```

## Avoid accidental public surface

- Return only documented functions and values from a module. Keep helpers local so users cannot depend on unstable internals.
- Prefer one stable module table to environment mutation or globals. Avoid modifying `_G` to make a module convenient to call.
- Do not expose a table that callers are free to mutate unless that is part of the API contract.
- Document whether functions mutate their receiver, input tables, or shared state.
- Use plain function calls where practical. Metamethod-based APIs can hide work and error sources from a caller.

## Compatibility notes

- Lua 5.1 uses function environments and has `getfenv` and `setfenv`; Lua 5.2 and later use `_ENV` for global name resolution. Do not use those mechanisms as a portable sandbox.
- Lua 5.2 and later can yield across `pcall` and `xpcall` in cases where Lua 5.1 cannot. Do not make a cross-version callback contract depend on yielding through protected calls.
- LuaJIT 2.1 has Lua 5.1 API and ABI compatibility and its own extensions. Test it as a separate runtime rather than assuming that a 5.4 or 5.5 compile check proves compatibility.
