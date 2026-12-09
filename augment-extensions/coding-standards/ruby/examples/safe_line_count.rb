# frozen_string_literal: true

path = ARGV.fetch(0) do
  warn "usage: ruby safe_line_count.rb PATH"
  exit 2
end

line_count = 0
begin
  File.foreach(path, mode: "r:utf-8") do |_line|
    line_count += 1
  end
rescue Errno::EACCES, Errno::ENOENT, EncodingError => error
  warn "could not count lines: #{error.class}"
  exit 1
end

puts line_count
