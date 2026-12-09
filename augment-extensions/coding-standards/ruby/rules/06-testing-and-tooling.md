# Testing and tooling

## Test behavior through public boundaries

Choose the test framework already used by the repository. Minitest and RSpec are both valid options; neither is required by Ruby or this module. Keep tests deterministic and focused on behavior a caller can observe. Cover normal results, boundary values, invalid input, failure handling, and cleanup.

Test collaborators through small interfaces. Use fakes for external services when a real service is unnecessary, and keep stubs local to each test. Avoid relying on global process state, test order, wall-clock timing, network access, or developer-specific files.

Minitest is one optional choice. This small example keeps the assertion tied to a public outcome:

```ruby
require "minitest/autorun"

class Counter
  def initialize
    @value = 0
  end

  def increment
    @value += 1
  end

  def value
    @value
  end
end

class CounterTest < Minitest::Test
  def test_increment_changes_the_observable_value
    counter = Counter.new
    counter.increment

    assert_equal 1, counter.value
  end
end
```

The example requires Minitest to be available in the project test environment. It is not a runtime dependency of the module.

For libraries, test the public require path and important public contracts. For applications, test commands and service boundaries. Add regression coverage for a reproduced defect. Keep integration tests for places where real configuration, database behavior, filesystem semantics, or process interaction matters.

## Test the claimed runtime matrix

Run CI against the minimum supported Ruby version and the production version. Add current Ruby versions when dependencies and platforms support them. If supporting JRuby, TruffleRuby, or another implementation, test that implementation specifically instead of assuming MRI behavior is portable.

Test native extensions and platform behavior on every claimed target. A passing test on one OS does not establish that permissions, path handling, process spawning, encodings, or file replacement behave identically elsewhere.

Do not remove a failing supported runtime from a matrix without an explicit support decision. When a runtime becomes unsupported, update the gemspec, version manager files, CI, documentation, and release notes together.

## Select quality tools, avoid tool duplication

RuboCop is an optional linter and formatter. Configure its target Ruby version to match the project, pin it through the project's dependency workflow, and review autocorrect output before accepting it. Do not run competing formatters over the same files unless the repository has an intentional division of responsibility.

RBS, Sorbet, and Steep are optional type tools with different models and tradeoffs. Follow the selected project's configuration. Their checks supplement runtime tests and input validation; they do not prove behavior for values from external sources.

Use the repository's existing CI and editor setup. A new tool should have a clear owner, pinned version, documented command, and useful failure output. Do not require a global gem install for routine contribution when the project can declare a development dependency.

## Keep tests and examples safe

Use temporary directories and unique temporary files for filesystem tests. Restore environment variables and process state in ensure or framework-provided cleanup hooks. Do not run destructive commands or depend on a developer's home directory. Use fixed fake data and offline dependencies unless integration behavior itself is under test.

Keep sample tests focused on a behavior rather than private implementation details. When a test needs to inspect an internal detail, first ask whether that detail is part of a stable contract or whether the test should use a public outcome.

## Review checklist

- Does each test have deterministic setup and cleanup?
- Are errors and boundaries tested alongside the happy path?
- Does the matrix cover every version and runtime the project claims?
- Are optional tools pinned and configured for the project's Ruby version?
- Are package and example checks safe to run offline?
