# Coroutines, Memory, and Performance

Coroutines are suspended computations in one Lua execution thread. They support cooperative scheduling but do not make CPU-bound work parallel.

## Coroutines and host event loops

- Document who resumes a coroutine, what each yielded value means, and how errors and cancellation are reported.
- Check every `coroutine.resume` result. It returns a success flag followed by values or the error object.
- Use a host scheduler or event loop to coordinate I/O and timers. A coroutine does not create a native thread, event loop, or parallel execution by itself.
- Avoid yielding while holding a lock, transaction, temporary global mutation, or resource that another resumed task can observe in an unsafe state.
- Keep host callbacks short and define how a coroutine is stopped. In Lua 5.4+, `coroutine.close` closes pending to-be-closed variables; do not assume it exists in earlier versions.
- Lua 5.2 changed yieldability across protected calls and some metamethod contexts. Check the target version and embedding API before relying on a yield crossing a C call.

```lua
local function visit(values)
    for _, value in ipairs(values) do
        coroutine.yield(value)
    end
end

local worker = coroutine.create(visit)
local ok, value = coroutine.resume(worker, { "prepare", "run", "finish" })
assert(ok and value == "prepare")
```

## Garbage collection and memory

- Let the runtime manage ordinary object memory. Keep references scoped and remove long-lived entries from caches when their ownership ends.
- Measure allocations and retained objects under representative workloads before changing collection settings.
- Treat `collectgarbage` options and defaults as version-specific controls. An embedding host may disable or wrap them.
- Lua 5.4 added a generational collection mode. Lua 5.5 changes major collection behavior and array memory use. Do not carry a tuning result from one version into another without measurement.
- Be cautious with weak tables, closures, caches, and table keys. A reachable closure or key can keep more state alive than its caller expects.
- If memory limits matter, test realistic peak inputs and host allocator behavior. A test on the standalone interpreter does not prove the embedded host has the same memory budget.

## Performance

- Start with a correct, readable implementation. Profile the actual runtime and host before optimizing.
- Avoid repeated string concatenation in large loops when a table of fragments and one final `table.concat` better fits the workload.
- Prefer local references in hot paths only when measurement shows a benefit and the code remains clear.
- Consider algorithmic complexity, allocation rate, and I/O before micro-optimizing VM operations.
- Record benchmark inputs, runtime version, compiler options, and host environment so results can be reproduced.
- Do not compare LuaJIT and standard Lua using a warm-up or workload that favors only one runtime without stating the limits.
