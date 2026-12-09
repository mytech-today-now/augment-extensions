# Gems and public APIs

## Declare and resolve dependencies deliberately

Use the project's Gemfile and Bundler workflow for application dependencies. Keep the lockfile under version control for applications so development, CI, and deployment resolve the intended graph. In a reusable gem, declare runtime dependencies in the gemspec and keep test, lint, and packaging tools in development dependencies.

Add a dependency only when the maintenance and security cost is justified. Prefer the standard library for simple capabilities, but account for components that are separate default gems and for changes across supported Ruby versions. Avoid pinning transitive dependencies directly unless the project has a compatibility or security reason.

Review gem source, version constraints, native extensions, platform support, license, maintainer activity, release history, and advisory status before adoption. Commit lockfile changes with the source change that requires them. Test both the resolved lockfile and the supported Ruby versions.

## Declare Ruby compatibility honestly

For a gem, set required_ruby_version to the lowest Ruby release the code and runtime dependencies support. Keep that value aligned with syntax, core APIs, dependencies, CI, and documentation. For an application, use the project's runtime manager and deployment policy.

Do not set a broad version range based only on a successful syntax check. A method can be absent, behave differently, or be supplied by a version-specific default gem. Exercise the advertised range in CI or narrow the claim.

```ruby
Gem::Specification.new do |spec|
  spec.name = "example-library"
  spec.version = "1.0.0"
  spec.required_ruby_version = ">= 3.4"
end
```

The version in this example is a package decision, not a baseline recommendation for every project.

Separate Ruby's version from the gem's version. Use the repository's release policy for the gem itself. A breaking public contract may require a major version; compatible additions and fixes follow the project's SemVer policy. Communicate deprecations before removal when users have a migration path.

## Keep public APIs small and stable

Treat documented methods, constants, accepted keyword arguments, error classes, return values, and side effects as contracts. Prefer a small set of explicit methods over exposing internal state. Avoid making every class public simply because it is easy to require.

When changing an API, inspect callers and tests, decide how older call sites should behave, and document migration steps. Add keyword arguments compatibly when possible. Do not repurpose a positional argument or alter a default silently. If an API is experimental or internal, mark that status clearly.

Avoid leaking dependency-specific objects through a public API unless the library intentionally adopts that dependency as part of its contract. Wrap external clients or values when callers need a stable boundary.

## Choose type information by project need

RBS, Sorbet, and Steep are optional, distinct approaches. Adopt the method used by the repository or compare a concrete need such as editor assistance, boundary checking, or gradual migration. Do not add multiple typing systems solely to imply stronger correctness. Keep signatures and checked behavior aligned as code changes.

Types do not replace runtime validation for JSON, environment values, database rows, process output, or other external data. Use tests and boundary checks for values whose shape is not guaranteed by Ruby's runtime.

## Package and load intentionally

Include only intended files in a gem package. Verify the built gem contents and test requiring the installed artifact, not only the source checkout. Keep the entry point stable and avoid work during require. If native extensions or platform-specific files are used, document the supported build targets and failure modes.

## Review checklist

- Are runtime and development dependencies separated?
- Does the declared Ruby minimum match code, dependencies, CI, and deployment?
- Are public methods, errors, and side effects documented?
- Is a type tool justified by a project requirement and consistent with its conventions?
- Has the packaged artifact been checked independently of the checkout?
