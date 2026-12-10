# Testing, C API, and Tooling

Test the behavior that belongs to the Lua module separately from behavior supplied by its host. Keep runtime, native interface, and toolchain claims tied to a declared configuration.

## Testing and documentation

- Run syntax checks and behavior tests with each Lua version the project supports. A successful parse does not prove library availability, host integration, or correct behavior.
- Test public input boundaries, empty and malformed values, error returns, mutation guarantees, and cleanup after both success and failure.
- Keep ordinary tests deterministic and local. Isolate tests that intentionally execute process, filesystem, or native operations behind disposable fixtures and explicit permissions.
- Test `require` with the project's real module layout and working-directory assumptions. Avoid tests that pass only because a developer machine has an extra global package path.
- Document the exact runtime, commands, environment variables, and expected output. Identify optional formatters, linters, and test libraries as project-selected tools rather than Lua standard libraries.
- Use a formatter and static checker consistently when the repository configures them. Review their rules against the project's supported Lua version and dialect.

```lua
local function validate_limit(value)
    if type(value) ~= "number" or value % 1 ~= 0 then
        return nil, "limit must be an integer"
    end
    if value < 1 or value > 100 then
        return nil, "limit must be between 1 and 100"
    end
    return value
end

assert(validate_limit(25) == 25)
local value, message = validate_limit(0)
assert(value == nil and message == "limit must be between 1 and 100")
```

This check avoids integer-specific syntax and works with standard Lua 5.4 and 5.5 number semantics.

## C API and embedding

- Build Lua C modules against the exact headers and configuration used by the target runtime. The Lua project's version history warns that different Lua versions may require embedded applications and C libraries to be recompiled.
- Follow the Lua C API stack discipline. Check argument types and conversion success, balance pushed values, and keep stack indices valid across calls that may reallocate the stack.
- Do not retain pointers to Lua-managed strings or stack values after their documented lifetime. Copy data into host-owned storage if it must outlive the current stack operation.
- Use protected calls at host boundaries where Lua errors must return control to the host. Review the exact error and panic behavior for the selected API version.
- Lua errors can use non-local control flow. In C++ integrations, do not allow a Lua long jump to bypass C++ destructors; use a compatible protected boundary and ownership pattern.
- Keep allocators, callbacks, and userdata finalizers explicit. Avoid calling a Lua API from a thread that does not own or synchronize access to that Lua state.

## Foreign-function interfaces

- Standard Lua does not define a universal FFI library. C modules and host bindings are separate components with their own ABI, memory ownership, error, and thread-safety contracts.
- LuaJIT's FFI is a LuaJIT-specific extension. It can access native memory and call native functions; gate it as privileged native code and validate structure layout, calling conventions, and library versions.
- Do not assume that a C module built for Lua 5.1 works with Lua 5.4 or 5.5. ABI compatibility within a Lua version line does not imply compatibility across versions.
- Keep native code optional and isolated from pure Lua modules so consumers can identify required compiler and platform support.
