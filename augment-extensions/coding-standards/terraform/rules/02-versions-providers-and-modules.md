# Versions, Providers, and Modules

Declare the version and identity constraints the configuration actually supports. Terraform CLI versions, provider versions, and module versions are separate dependencies with different selection and locking behavior.

## Set version constraints for the project

- Use required_version to constrain the Terraform CLI version required by the configuration. It does not constrain provider plugin versions.
- In each module, declare provider requirements in the top-level terraform.required_providers block. Set the intended local provider name and exact source address. The source address identifies the publisher and registry location; never infer it from a resource prefix.
- Declare version constraints that reflect tested compatibility and required features. Terraform combines constraints from the root and child modules. A reusable child module commonly declares the minimum provider version that contains the features it uses; a root module can set a narrower range to control upgrade cadence. Follow the organization's tested compatibility policy.
- Do not copy a sample constraint into every project as a universal version recommendation. Provider release cadence, support commitments, and compatibility tests differ.

Example syntax uses a fictional provider address and is not a provider to install:

```hcl
terraform {
  required_providers {
    service = {
      source  = "registry.example.invalid/acme/service"
      version = ">= 2.4.0, < 3.0.0"
    }
  }
}
```

The address and range above illustrate syntax only. Replace them only after verifying the provider's official source and compatibility policy. Do not run terraform init against this illustrative address.

## Configure providers at the correct boundary

- Configure provider settings and credentials in the root module or approved execution environment. Avoid hard-coded credentials and avoid embedding a provider configuration in a reusable child module.
- Provider aliases represent additional configurations of one provider. Document what each alias means, pass it explicitly to the intended child module, and declare configuration_aliases in the child module when its resources use an alias supplied by the caller.
- Avoid a default provider configuration that could silently target the wrong account, subscription, project, region, or endpoint. Make environment-specific selection explicit in the consuming root and its execution policy.
- A provider's source, release history, checksum provenance, publisher, and privileges are separate trust questions. Review the provider documentation and source, organization allowlists, and release provenance policy before installation. A matching checksum detects package changes; it does not prove that provider code is trustworthy.

## Understand provider and module locking

Terraform's .terraform.lock.hcl records selected provider versions and package checksums for the root configuration. Terraform maintains it during initialization. Root configurations normally commit the lock file so teammates and automation use the reviewed provider selections. Do not edit hashes or versions by hand.

The dependency lock file does not record remote module versions. For registry modules, declare a version constraint in the module block. Choose a narrow version range or exact release when reproducibility and change approval require it. For Git sources, use a reviewed immutable reference where the hosting system supports one. Trust and review module source code before initialization.

Keep a dependency update intentional:

1. Review the provider or module release notes and compatibility requirements.
2. Update the configuration constraint or source reference as needed.
3. Run initialization with the intended upgrade behavior in an isolated or approved environment.
4. Review lock file changes and validate the changed configuration and plan.
5. Commit the configuration and its reviewed provider lock file together when the project uses version control for that root.

Do not use terraform init -upgrade as an incidental setup step. It deliberately asks Terraform to reselect newer versions allowed by the constraints.

## Reproduce initialization safely

Initialization can contact registries, download providers and modules, and configure a backend. Use approved mirrors and pinned sources where required. Keep .terraform/ out of source control because its contents can include backend configuration. Do not place credentials in backend blocks, -backend-config values that are saved with local metadata, or plan artifacts.

See [Provider Requirements](https://developer.hashicorp.com/terraform/language/providers/requirements), [Providers Within Modules](https://developer.hashicorp.com/terraform/language/modules/develop/providers), [Dependency Lock File](https://developer.hashicorp.com/terraform/language/files/dependency-lock), and [Use Modules in Your Configuration](https://developer.hashicorp.com/terraform/language/modules/configuration).
