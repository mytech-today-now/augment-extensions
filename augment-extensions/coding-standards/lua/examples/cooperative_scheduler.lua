local function task(name, values)
    for _, value in ipairs(values) do
        print(name .. ": " .. value)
        coroutine.yield()
    end
end

local queue = {
    coroutine.create(function()
        task("alpha", { "prepare", "run", "finish" })
    end),
    coroutine.create(function()
        task("beta", { "open", "process", "close" })
    end),
}

while #queue > 0 do
    local current = table.remove(queue, 1)
    local ok, message = coroutine.resume(current)
    if not ok then
        error(message, 0)
    end

    if coroutine.status(current) ~= "dead" then
        queue[#queue + 1] = current
    end
end
