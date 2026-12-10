# Errors and Resource Lifecycle

Make expected failures part of an API contract. Use protected calls at boundaries where an error must be translated or contained, and close resources deterministically.

## Expected and exceptional outcomes

- Validate external inputs before indexing deeply, mutating state, or calling host APIs.
- Return `nil, message` or a documented result table for expected invalid input, missing records, and ordinary lookup failures.
- Raise an error for broken programmer assumptions or unexpected failures that the caller cannot safely ignore. Use a useful error level when stack location matters.
- Do not make callers parse error text to determine a machine-readable result. Return a stable code or structured value for that purpose.
- Use `assert` for invariants inside trusted code or concise examples, not as the sole validation of untrusted inputs.

## Protected calls

- Use `pcall` or `xpcall` around a boundary that can legitimately fail and where the caller has a recovery action. Keep the protected region small.
- Preserve useful diagnostics when translating an error. If the `debug` library is available and permitted, `debug.traceback` can enrich diagnostics, but embedded hosts may omit that library.
- Do not catch an error only to return success, discard the error, or continue with corrupted state.
- Lua 5.2 and later allow yielding across protected calls in supported contexts; Lua 5.1 has different yield restrictions. Check LuaJIT's documented behavior separately.

```lua
local function parse_record(text, decoder)
    if type(text) ~= "string" then
        return nil, "text must be a string"
    end
    if type(decoder) ~= "function" then
        return nil, "decoder must be a function"
    end

    local ok, value = pcall(decoder, text)
    if not ok then
        return nil, "record decoder failed: " .. tostring(value)
    end
    return value
end
```

## Resource cleanup

- Pair acquisition with cleanup on success, early return, and error. Keep the cleanup owner explicit.
- In standard Lua 5.4 and 5.5, use a local `<close>` variable only for values with a valid `__close` metamethod, such as standard file handles. It closes on scope exit, including an error.
- Before Lua 5.4, use explicit protected cleanup or a host-provided scoped resource helper. Do not copy `<close>` syntax into a 5.3-compatible file.
- Treat cleanup errors deliberately. Do not let an error handler hide a failed flush, close, transaction rollback, or host resource release.
- A suspended coroutine can retain to-be-closed variables. In Lua 5.4+, explicitly close a suspended coroutine when abandoning it, or arrange for its scope to finish.
- Never assume garbage collection runs at a specific time or is a substitute for closing files, sockets, locks, or transactions.

```lua
local file, message = io.open("input.txt", "r")
if not file then
    return nil, message
end

local input <close> = file
for line in input:lines() do
    print(line)
end
```

This `<close>` example targets Lua 5.4 and 5.5. File access policy must be enforced by the application or host.
