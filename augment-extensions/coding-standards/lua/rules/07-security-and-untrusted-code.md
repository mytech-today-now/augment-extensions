# Security and Untrusted Code

Lua is commonly embedded in a host application. The host's exposed functions and configuration determine the script's authority. Removing a few global names does not by itself create a secure sandbox.

## Treat code loading as execution

- Treat `load`, `loadfile`, `dofile`, Lua 5.1 `loadstring`, bytecode loading, and custom `require` searchers as code execution paths. Do not compile or load untrusted code without a reviewed isolation design.
- Treat `package.path`, `package.cpath`, `package.loadlib`, `io`, `os`, `debug`, and any host-registered function as capability-bearing APIs.
- Do not accept a module name, file path, or library path from an untrusted caller and append it directly to a search path.
- Verify that a loaded file resolves inside an approved root using the host's filesystem APIs. String prefix checks alone do not safely handle path separators, case folding, junctions, or symlinks.
- Keep secrets and privileged host callbacks out of script-visible globals unless the script is trusted for that authority.

```lua
local function call_decoder(decoder, text)
    if type(decoder) ~= "function" then
        return nil, "decoder must be supplied by trusted application code"
    end
    if type(text) ~= "string" then
        return nil, "text must be a string"
    end

    local ok, result = pcall(decoder, text)
    if not ok then
        return nil, "decoder failed: " .. tostring(result)
    end
    return result
end
```

The example accepts an already-authorized function. It does not compile source or establish a sandbox.

## Do not promise a sandbox without isolation

- An environment table passed to `load` in newer Lua versions controls name lookup; it does not impose CPU, memory, filesystem, process, or native-code limits.
- Removing `io`, `os`, `debug`, and `package` can reduce accessible capabilities, but reachable functions, userdata, metatables, C modules, and host callbacks may still expose authority.
- A robust design needs a documented threat model, a minimal host capability set, limits on instruction or wall-clock work, memory controls, and a safe failure path. If hostile code is in scope, prefer an operating-system process boundary with platform-enforced permissions and resource limits.
- Test the exact embedded build and exposed API set. A standalone Lua test does not establish security of a game engine, plugin host, server, or application embedding Lua.
- Treat native interfaces such as LuaJIT FFI as native-code authority. Do not offer FFI to untrusted code.

## Process and filesystem boundaries

- Avoid shell command construction. Lua's `os.execute` passes a command string to platform process facilities and has platform-dependent semantics. Prefer a host API with structured arguments and explicit permissions.
- Treat filenames, module names, environment variables, and content as untrusted input at application boundaries.
- Avoid changing the process working directory or global package search path from reusable library code.
- Do not log secrets or complete untrusted payloads by default. Bound diagnostic size and escape terminal control characters when displaying content.
