# Tables, Collections, and Iteration

Tables are Lua's primary aggregate data structure. Define whether each table is a sequence, map, record, or mixed structure, and do not rely on unspecified ordering.

## Sequences and maps

- Treat a sequence as a dense array indexed from 1 through a documented length. `#t` is not a count operation for tables with holes.
- Use `ipairs` for a dense sequence when stopping at the first absent integer key is intended. Use `pairs` for all key-value entries without assuming a traversal order.
- Store an explicit count or boundary when `nil` values or gaps are meaningful. `table.pack` and `table.unpack` have version history; verify availability for older targets.
- Use strings, numbers, booleans, and stable object identities as map keys only when their equality and lifetime semantics fit the contract. A table used as a key is compared by identity unless the relevant operation uses a metamethod.
- Do not use a mixed sequence and map table when the roles can be represented separately.

```lua
local names = { "Ada", "Grace", "Linus" }
for index, name in ipairs(names) do
    print(index, name)
end

local by_id = { ["u-17"] = "Ada", ["u-23"] = "Grace" }
local ids = {}
for id in pairs(by_id) do
    ids[#ids + 1] = id
end
table.sort(ids)
for _, id in ipairs(ids) do
    print(id, by_id[id])
end
```

## Ordering and length

- Never promise the order of `pairs` unless the application sorts keys before presenting them.
- `table.sort` expects a sequence and a consistent ordering function. Use a tie-breaker if a stable output order matters.
- The length operator `#` on a table with holes can return a border, not the number of present entries. Do not use it to validate sparse user input.
- Define an explicit representation for ordered maps, such as an array of key-value records plus a separate lookup table.
- The standard Lua manual defines table iteration and sequence behavior. Do not assume that another Lua-derived runtime implements the same ordering or metamethod hooks.

## Copying and mutation

- Assignment copies a table reference, not its contents. State whether a function owns a table or merely borrows it.
- A shallow copy duplicates only the outer table. A deep copy needs a cycle policy and a policy for metatables, userdata, and shared references.
- Avoid mutating a table while traversing it unless the exact mutation is documented and safe for that traversal. Prefer collecting keys before changing membership.
- Validate batch inputs before applying mutations when a partial update would leave state inconsistent.
- Consider memory cost before copying large tables. Measure the real workload and retain data only as long as needed.

## Version differences

- Lua 5.2 added `__pairs` and `__ipairs` hooks. Lua 5.1 does not provide those table iteration hooks in the same way.
- Lua 5.3 added `table.move`, integer subtypes, and bitwise operators. Check the target manual before using these in compatibility code.
- Lua 5.5 added `table.create` as a preallocation hint. It is not available in the Lua 5.4 baseline.
- LuaJIT may add or conditionally enable compatibility behavior. Consult the LuaJIT documentation and build configuration instead of extrapolating from standard Lua.
