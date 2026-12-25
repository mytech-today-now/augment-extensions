# Baselines, Structure, and Upgrades

Use this rule before changing Rails application setup, dependencies, configuration, or conventions. Rails defaults and APIs change by release. See sources 1 to 4 and 11 in `sources.md`.

## Establish the consumer baseline

- Inspect `Gemfile`, `Gemfile.lock`, `.ruby-version` or the project's runtime file, CI matrices, deployment images, and the Rails application configuration. Confirm the version actually used by each supported environment.
- Treat `Gemfile.lock`, supported Ruby declarations, CI, and deployment targets as the source of truth. Do not infer the baseline from the newest Rails documentation or from a version in an example.
- Check `config.load_defaults`, `config/application.rb`, environment files, initializers, engines, and existing app conventions before changing a default. A Rails version upgrade and a defaults upgrade can have separate effects.
- Check Rails APIs and defaults against the installed version. Identify deprecations and behavior changes in the release notes for every version crossed.
- Do not upgrade Rails or Ruby as incidental cleanup for a feature request. If the requested change requires an upgrade, state the compatibility reason and keep the upgrade independently testable.

## Follow the existing application structure

- Preserve the application's established namespaces, engines, concerns, service objects, presenters, policy objects, and domain boundaries. Rails conventions help discovery, but they do not require every application to adopt the same architecture.
- Keep files in the application's existing autoloaded paths and use the constant naming that matches the Zeitwerk path. Check `bin/rails zeitwerk:check` when a change affects autoloadable names or paths and the consumer supports that task.
- Use the project's generators, formatters, linters, and static checks when they are already part of its workflow. Review generated changes before accepting them.
- Keep environment-specific behavior in the existing configuration layer. Avoid production settings in shared development or test configuration, and avoid using `Rails.env` checks as a substitute for clear environment configuration.
- Reuse the application's current initialization and dependency setup. Do not add a gem, engine, database adapter, or middleware because an example assumes it.

## Configuration and secrets

- Store non-secret configuration in the project's existing settings source. Keep credentials out of the repository and use the deployed secret-management path already chosen by the application.
- Use Rails credentials or environment variables according to the project's operational contract. Do not print resolved secrets in logs, exceptions, task output, or diagnostics.
- Keep credentials and service endpoints environment-specific. Validate required settings at startup when the application already has a configuration validation boundary.
- Follow current Rails configuration documentation before relying on a new setting or a version-specific default.

## Upgrade and maintenance work

- Upgrade incrementally across supported minor series. Run the current test suite before and after each step, read all intervening release notes, and address deprecations before moving forward.
- Review generated framework changes, initializer diffs, schema changes, lockfile changes, and framework defaults as separate evidence.
- Recheck optional adapters and gems against the target Rails and Ruby versions. Core Rails compatibility does not prove that an adapter, engine, or deployment integration is compatible.
- Keep the application's documented support matrix synchronized with actual CI and deployment support. Do not convert a dated module snapshot into a product support promise.

Check the target app's runtime before upgrading:

```sh
bin/rails about
```
