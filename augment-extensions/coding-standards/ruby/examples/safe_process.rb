# frozen_string_literal: true

require "open3"

stdout, _stderr, status = Open3.capture3("ruby", "--version")
unless status.success?
  warn "ruby version check failed with exit status #{status.exitstatus}"
  exit status.exitstatus || 1
end

print stdout
