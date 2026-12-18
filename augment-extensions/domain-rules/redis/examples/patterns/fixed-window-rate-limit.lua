-- STATIC EXAMPLE. This script increments a key and may set its expiry.
-- Review and test only with an approved disposable Redis environment.
-- KEYS[1]: fictional counter key, for example demo:limits:account-42:window-1
-- ARGV[1]: window length in milliseconds
-- ARGV[2]: maximum requests in this fixed window

local count = redis.call("INCR", KEYS[1])

if count == 1 then
  redis.call("PEXPIRE", KEYS[1], tonumber(ARGV[1]))
end

local allowed = 0
if count <= tonumber(ARGV[2]) then
  allowed = 1
end

return { count, allowed }
