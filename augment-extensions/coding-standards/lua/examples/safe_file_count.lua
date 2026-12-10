local filename = arg[1]
if filename == nil or filename == "" then
    io.stderr:write("usage: lua safe_file_count.lua <path>\n")
    os.exit(2)
end

local handle, open_error = io.open(filename, "r")
if not handle then
    io.stderr:write("cannot open file: " .. tostring(open_error) .. "\n")
    os.exit(1)
end

local input <close> = handle
local line_count = 0
for _ in input:lines() do
    line_count = line_count + 1
end

print(string.format("%s: %d lines", filename, line_count))
