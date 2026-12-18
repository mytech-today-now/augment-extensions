# Source References

Documentation was reviewed on 2026-12-16. These HashiCorp Developer pages describe Terraform behavior. Recommendations in the module are identified as project practices and must be adapted to the consuming project's supported release, providers, backend, and policies.

## Configuration and dependency behavior

- [Style Guide](https://developer.hashicorp.com/terraform/language/style) covers the recommended file layout, formatting, variables, providers, and module version constraints.
- [Version Constraints](https://developer.hashicorp.com/terraform/language/expressions/version-constraints) describes constraint syntax and how Terraform CLI, provider, and module constraints are combined.
- [Provider Requirements](https://developer.hashicorp.com/terraform/language/providers/requirements) describes provider local names, source addresses, and version constraints.
- [Providers Within Modules](https://developer.hashicorp.com/terraform/language/modules/develop/providers) describes provider configuration ownership and provider aliases for child modules.
- [Dependency Lock File](https://developer.hashicorp.com/terraform/language/files/dependency-lock) explains that .terraform.lock.hcl records provider selections and checksums, not module selections.
- [Use Modules in Your Configuration](https://developer.hashicorp.com/terraform/language/modules/configuration) describes module sources, registry version constraints, and initialization after source changes.
- [terraform providers lock](https://developer.hashicorp.com/terraform/cli/commands/providers/lock) describes provider checksum selection and its limits as a trust assessment.

## State, secrets, and change safety

- [State](https://developer.hashicorp.com/terraform/language/state) describes state purpose, local state behavior, collaboration, and why state needs secure access.
- [Manage Sensitive Data](https://developer.hashicorp.com/terraform/language/manage-sensitive-data) describes sensitive markings, ephemeral values, write-only arguments, and state and plan exposure.
- [Backend Configuration](https://developer.hashicorp.com/terraform/language/backend) describes backend configuration, credentials, initialization, and state migration.
- [State Locking](https://developer.hashicorp.com/terraform/language/state/locking) describes backend-dependent state locks and force-unlock limits.
- [CLI Workspaces](https://developer.hashicorp.com/terraform/language/state/workspaces) documents CLI workspace use and cases where workspaces are not an appropriate isolation boundary.
- [Lifecycle Meta-Arguments](https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle) describes resource lifecycle settings, including prevent_destroy and ignore_changes behavior.
- [Refactor Modules](https://developer.hashicorp.com/terraform/language/modules/develop/refactoring) describes moved blocks, address changes, and compatibility considerations.

## Validation and testing

- [terraform init](https://developer.hashicorp.com/terraform/cli/commands/init) describes initialization, providers, modules, backends, and migration options.
- [terraform validate](https://developer.hashicorp.com/terraform/cli/commands/validate) describes initialized configuration validation and its boundary from remote services.
- [Tests](https://developer.hashicorp.com/terraform/language/tests) describes test files and run commands. Run blocks default to apply unless configured otherwise.
- [Provider Mocking](https://developer.hashicorp.com/terraform/language/tests/mocking) describes mock providers, available in Terraform 1.7.0 and later, and their test-state behavior.

The pages above are maintained by HashiCorp and can change. Recheck version-sensitive claims before applying the guidance to a later Terraform release.
