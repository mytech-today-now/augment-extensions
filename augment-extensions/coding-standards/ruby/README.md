# Ruby Coding Standards

Project-agnostic Ruby language guidance for libraries, scripts, command-line tools, and services. This is language guidance, not Rails guidance. It complements framework, security, testing, and general software-development guidance. The consuming project's supported Ruby versions, API contracts, and established conventions take precedence.

## Overview

Use the rules to design and review Ruby code across compatibility, object boundaries, collections, resources, errors, gems, tests, concurrency, security, performance, and observability. They do not prescribe a framework, type system, or application architecture.

## Compatibility

Official release status was checked on 2026-12-08. Ruby 4.0.10 was the latest stable release listed; 4.0 and 3.4 were in normal maintenance. Ruby 3.3 was in legacy maintenance, with EOL expected on 2027-03-31. Ruby 3.2 was EOL, and Ruby 4.1.0 was a preview.

Follow the project's runtime pin and CI matrix. New projects should choose a maintained line supported by their deployment and dependencies. Libraries should declare their actual minimum with required_ruby_version. The examples use Ruby 3.4-compatible syntax and standard libraries, with no Ruby 4.0-only behavior.

## Installation

In an initialized Augx project:

```sh
augx search ruby
augx show coding-standards/ruby
augx show coding-standards/ruby README.md
augx link coding-standards/ruby
augx gui
```

This module is static guidance. Linking it does not install Ruby, gems, editors, type checkers, or frameworks.

## Usage

1. Check the runtime pin, gemspec, Gemfile, lockfile, CI matrix, and deployment constraints.
2. Apply relevant rules while preserving existing contracts and conventions.
3. Check syntax and APIs against the oldest claimed Ruby version.
4. Validate external data, process, file, and concurrency boundaries.
5. Run the project's selected tests and tools.

## Contents

| Rule | Use it for |
|---|---|
| [Baselines and organization](rules/01-baselines-and-organization.md) | Runtime support, project structure, naming, formatting, and compatibility |
| [Idioms and object design](rules/02-idioms-and-object-design.md) | Methods, modules, visibility, composition, duck typing, and metaprogramming |
| [Collections and resource lifecycle](rules/03-collections-and-resource-lifecycle.md) | Blocks, Enumerable, mutation, immutability, files, and cleanup |
| [Errors and boundaries](rules/04-errors-and-boundaries.md) | Validation, exceptions, error translation, and cleanup behavior |
| [Gems and public APIs](rules/05-gems-and-public-apis.md) | Dependencies, gem packaging, compatibility, and public contracts |
| [Testing and tooling](rules/06-testing-and-tooling.md) | Behavior tests, supported Ruby matrices, and optional quality tools |
| [Concurrency, performance, and observability](rules/07-concurrency-performance-and-observability.md) | Threads, queues, Ractors, profiling, and safe diagnostics |
| [Security and process boundaries](rules/08-security-and-process-boundaries.md) | Deserialization, eval, shell commands, paths, files, and secrets |

## Examples

See [examples/README.md](examples/README.md) for the baseline and commands.

- [Catalog example](examples/catalog.rb) shows validated value construction, private state, collection queries, and a runnable assertion.
- [Safe line counter](examples/safe_line_count.rb) uses a block-based file API and reports expected input failures.
- [Fixed-argument process example](examples/safe_process.rb) uses Open3 with a fixed executable and separate arguments.

These focused examples are not complete applications. Augx displays them as static text and never executes them.

## Optional tooling

Choose tools to match the repository. Minitest and RSpec are alternative test frameworks. RuboCop can lint and format Ruby code. RBS, Sorbet, and Steep provide different optional approaches to static type information and checking. None is required by this module, and the examples do not depend on them.

## Official references

The version and API references checked for this module, with their verification date, are listed in [sources.md](sources.md). Ruby style details such as two-space indentation are presented as common conventions, not language requirements.

## Character Count

The verified recursive character count is 49,421 characters. It includes every file in this module, including the manifests, documentation, rules, and examples. The same value is recorded in module.json and metadata.json. Hidden files are excluded by the repository's character-count utility.

## Version

1.0.0

See [CHANGELOG.md](CHANGELOG.md) for module changes.
