# Baselines and organization

## Select and verify the supported Ruby baseline

Treat the consuming project's runtime declaration and test matrix as the contract. Check files such as .ruby-version, .tool-versions, mise.toml, Gemfile, gemspec, container definitions, deployment manifests, and CI workflows. A local interpreter version does not establish what production supports.

For a library, declare the minimum version the implementation and dependencies really support with required_ruby_version in the gemspec. Test that baseline in CI. For an application, pin the runtime using the repository's chosen version manager or deployment configuration and test the same version family used in production. If a dependency drops an older Ruby version, decide and document the compatibility change rather than letting resolution change it silently.

As checked on 2026-12-08, Ruby 4.0 and 3.4 were in normal maintenance, Ruby 3.3 was in legacy maintenance, and Ruby 3.2 was EOL. Ruby 4.1 was a preview. This release status is time-sensitive; consult the official maintenance page before using it as a policy. Preview APIs are not a stable production baseline.

Prefer the simplest syntax and standard-library APIs that fit the declared baseline. If a file intentionally needs a newer API, isolate the use, guard it where appropriate, and test both supported paths. Do not raise a project's minimum version just to use a recent syntax form when a clear compatible form exists.

## Use the repository's structure

Follow existing package and application layout. A conventional gem often puts code under lib/, executables under exe/ or bin/, tests under test/ or spec/, and package metadata in a gemspec. These are conventions, not Ruby requirements. An application may use a different layout that better expresses its domain.

Use explicit require statements for runtime dependencies and keep load-time work small. Avoid network calls, process execution, filesystem mutation, or environment-dependent initialization from a file that consumers load. Keep executable entry points thin and delegate behavior to code that can be required and tested.

Keep source files and namespaces aligned. Use a top-level module to prevent accidental constant collisions:

```ruby
module LibraryCatalog
  class Search
    def initialize(repository:)
      @repository = repository
    end
  end
end
```

Do not put all behavior into one large file or split a small, coherent feature into many empty wrappers. Extract a class or module when it owns a clear responsibility or boundary.

## Keep conventions consistent

Ruby itself does not require a formatter or one style guide. Follow the repository's checked-in formatter and linter configuration. Where a project has no convention, common Ruby practice is two spaces for indentation, snake_case for methods and local variables, CamelCase for classes and modules, and uppercase constants. Use predicate method names ending in ? and reserve ! for a meaningful behavioral distinction.

Keep lines, method size, comments, and blank lines consistent with neighboring code. Write comments for intent or a non-obvious constraint, not to narrate each statement. Prefer a short example in documentation when a public method's behavior is not clear from its name and arguments.

Treat frozen_string_literal comments, trailing commas, line-length targets, and formatter options as repository policy. Do not add a magic comment or reformat unrelated files merely because a tool's default differs from the project.

## Organize by ownership

Put a behavior near the data and policy it owns. Keep transport, persistence, command-line parsing, and domain decisions separable when the application requires those boundaries. Do not impose a layered architecture on a small script or force every object into a class.

Avoid global state and broad top-level constants in reusable libraries. Namespaced constants reduce collisions. Keep public entry points small; mark implementation details private where the language's method visibility can express that intent. Document intentional extension points and avoid treating incidental helpers as stable APIs.

## Review checklist

- Does the declared baseline match syntax, APIs, gems, and deployment targets?
- Is the code placed consistently with this repository?
- Are load-time actions safe and predictable?
- Are names clear about ownership and side effects?
- Are project-selected formatter and linter settings being followed?
