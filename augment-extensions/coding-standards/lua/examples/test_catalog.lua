local Catalog = require("catalog")

local function expect_equal(actual, expected, message)
    if actual ~= expected then
        error(message or string.format("expected %s, got %s", tostring(expected), tostring(actual)))
    end
end

local catalog, message = Catalog.new({
    { id = "lua", title = "Lua" },
    { id = "luajit", title = "LuaJIT" },
})
assert(catalog, message)
expect_equal(catalog:get("lua").title, "Lua")
expect_equal(catalog:get("missing"), nil)

local listed = catalog:list()
expect_equal(#listed, 2)
listed[1].title = "changed by caller"
expect_equal(catalog:get("lua").title, "Lua", "list must return defensive copies")

local duplicate, duplicate_error = Catalog.new({
    { id = "same", title = "First" },
    { id = "same", title = "Second" },
})
expect_equal(duplicate, nil)
assert(duplicate_error:find("duplicate id", 1, true))

local invalid, invalid_error = Catalog.new({ { id = "bad id", title = "Invalid" } })
expect_equal(invalid, nil)
assert(invalid_error:find("invalid id", 1, true))

print("catalog tests passed")
