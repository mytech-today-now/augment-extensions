# Terraform Coding Standards

Provider-neutral, project-agnostic guidance for authoring and reviewing Terraform configurations in HCL and Terraform JSON syntax. This module complements programming-language and cloud-platform standards. The consuming project's approved architecture, supported Terraform and provider versions, state model, security requirements, and delivery process remain authoritative.

## Overview

Terraform is an infrastructure configuration language and execution workflow, not a cloud provider or application programming language. Use this module for Terraform-specific organization, interfaces, dependencies, state, plans, refactoring, testing, and operations. Pair it with the module for the actual programming language, provider, or platform when those rules apply.

The guidance distinguishes documented Terraform behavior from recommendations. Select a Terraform version, provider, backend, module source, test approach, and CI control based on the project's support policy and risk. Recheck the linked HashiCorp documentation for the Terraform release in use.

The rules cover:

- HCL organization, readable expressions, naming, addresses, and module boundaries.
- Terraform and provider constraints, provider source identity, aliases, lock files, and deliberate upgrades.
- Input and output contracts, validation, data sources, module trust, and dependency selection.
- State ownership, backend controls, collaboration, environments, recovery, drift, imports, and secrets.
- Plan review, replacement and deletion risk, lifecycle behavior, moved blocks, and safe refactoring.
- Formatting, validation, testing evidence, CI identity, observability, cost, and maintenance.

## Contents

1. rules/01-hcl-and-module-organization.md: HCL formatting, file boundaries, resource addresses, expressions, and module responsibilities.
2. rules/02-versions-providers-and-modules.md: Terraform constraints, provider identity and aliases, dependency lock files, module sources, upgrades, and initialization.
3. rules/03-inputs-outputs-and-dependencies.md: Typed interfaces, validation, sensitive values, locals, outputs, data sources, and dependency boundaries.
4. rules/04-state-secrets-and-environments.md: State ownership, backend protections, locks, environment separation, recovery, drift, imports, and secret handling.
5. rules/05-plan-review-and-safe-refactoring.md: Plan review, destructive changes, lifecycle controls, resource addresses, moved blocks, and approved migrations.
6. rules/06-validation-testing-and-operations.md: Formatting, initialization, validation, tests, review evidence, CI identity, operations, and cost.

## Usage

Link the module with:

```sh
augx link coding-standards/terraform
```

In augx gui, search for Terraform, HashiCorp Terraform, HCL, or terraform-standards. The generic module manager can show metadata and browse the README, rules, and examples as static files. Automatic context selection can use Terraform requests and .tf, .tfvars, .tf.json, and .tfvars.json paths when this module is linked.

## Setup

No Terraform CLI, provider, cloud account, credentials, backend, or deployment tool is required to read or link this guidance. Browsing and linking do not execute examples or contact providers.

## Examples

examples/module-interface contains a small root configuration that validates a string input, normalizes values in locals, and exposes a structured output. Its example.tfvars file contains only non-sensitive placeholder values. It declares no external provider, backend, resource, endpoint, or account identifier.

These files are educational review material. They are not an approved production deployment. Review them against the consuming project's version policy and conventions before adaptation. Do not run apply, destroy, import, or any command against a configured or remote backend as part of browsing or reviewing them.

## Primary references

The module's source list records the reviewed HashiCorp Developer references and review date. Start with the Terraform language style guide, version constraints, provider requirements, dependency lock file, state and sensitive data guidance, backend and locking documentation, lifecycle and refactoring references, and test and validation documentation.

## Character Count

The verified recursive character count is 43,340 characters.

## Version

This module is version 1.0.0. See CHANGELOG.md for its initial scope.
