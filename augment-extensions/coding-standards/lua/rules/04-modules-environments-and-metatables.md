# Modules, Environments, and Metatables

Use ordinary module returns and `require` for composition. Treat loader configuration and metatables as observable behavior that needs ownership, tests, and version boundaries.

## Module interfaces

- Give each module a stable name, one main responsibility, and a documented return value. A common pattern is a local table of public functions returned at the end of the file.
- Keep module initialization deterministic and inexpensive. Avoid performing file writes, process calls, network access, or global configuration changes at `require` time.
- Remember that `require` caches results in `package.loaded`. Do not rely on reloading a module to reset state unless the host provides and tests an explicit reload operation.
- Keep `package.path`, `package.cpath`, and custom searchers under application ownership. Do not append untrusted directories or let the current working directory define a privileged search path accidentally.
- Prefer explicit dependency arguments for replaceable services. Use `require` for stable module dependencies, not as a hidden service locator for mutable global state.

```lua
local M = {}

local function is_valid_id(value)
    return type(value) == "string" and value:match("^[%w_-]+$") ~= nil
end

function M.parse_id(value)
    if not is_valid_id(value) then
        return nil, "id must contain only letters, digits, underscores, or hyphens"
    end
    return value
end

return M
```

## Version-specific loading behavior

- Lua 5.1 has `module`, function environments, `loadstring`, and `package.loaders`. These are not a portable module design for Lua 5.2 and later.
- Lua 5.2 changed global lookup to `_ENV`, introduced `package.searchers`, and provides `table.unpack` where earlier code commonly used global `unpack`.
- The standard Lua 5.4 and 5.5 manuals define `require` through `package.searchers`, `package.path`, `package.cpath`, and `package.loaded`. Treat them as executable code-loading facilities.
- `load` and file-loading function signatures and environment behavior vary by Lua version. Verify the exact manual before compiling code strings or loading chunks.
- LuaJIT retains Lua 5.1 API and ABI compatibility while offering selected Lua 5.2 features and independent extensions. Some compatibility behavior depends on build flags.

## Metatables

- Use a metatable when it makes a stable abstraction clearer, such as method lookup through `__index` or a documented operator for a value type.
- Keep metamethods small, deterministic, and side-effect limited. Indexing, comparison, length, iteration, and arithmetic may invoke user code and raise errors.
- Avoid surprising fallback writes through `__newindex`. Make mutation rules visible in ordinary methods when possible.
- Do not claim that `__len`, `__pairs`, or `__ipairs` behaves identically across older Lua versions and derived runtimes. Lua 5.1, later standard Lua versions, and LuaJIT compatibility modes differ.
- Define identity and equality separately. A table's `__eq` behavior does not make it a suitable substitute for a stable serialized key.
- Test recursion and reentrancy when metamethods call code that can access the same object again.
