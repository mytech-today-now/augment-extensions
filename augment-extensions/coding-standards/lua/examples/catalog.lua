local Catalog = {}
Catalog.__index = Catalog

local function copy_record(record)
    return {
        id = record.id,
        title = record.title,
    }
end

function Catalog.new(records)
    if type(records) ~= "table" then
        return nil, "records must be a table"
    end

    local entries = {}
    local by_id = {}

    for index, record in ipairs(records) do
        if type(record) ~= "table" then
            return nil, string.format("record %d must be a table", index)
        end

        local id = record.id
        local title = record.title
        if type(id) ~= "string" or id == "" or id:find("%s") then
            return nil, string.format("record %d has an invalid id", index)
        end
        if type(title) ~= "string" or title == "" then
            return nil, string.format("record %d has an invalid title", index)
        end
        if by_id[id] ~= nil then
            return nil, "duplicate id: " .. id
        end

        local entry = { id = id, title = title }
        entries[#entries + 1] = entry
        by_id[id] = entry
    end

    return setmetatable({ entries = entries, by_id = by_id }, Catalog)
end

function Catalog:get(id)
    local record = self.by_id[id]
    if record == nil then
        return nil
    end
    return copy_record(record)
end

function Catalog:list()
    local result = {}
    for index, record in ipairs(self.entries) do
        result[index] = copy_record(record)
    end
    return result
end

return Catalog
