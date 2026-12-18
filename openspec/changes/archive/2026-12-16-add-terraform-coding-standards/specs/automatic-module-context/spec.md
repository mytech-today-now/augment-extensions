# Spec Delta

## ADDED Requirements

### Requirement: Terraform requests and file suffixes select linked Terraform guidance
Prompt relevance SHALL select linked coding-standards/terraform guidance for explicit Terraform or HCL work and for supported Terraform source and variable-file suffixes. Suffix checks SHALL be case-insensitive and SHALL NOT treat generic JSON files as Terraform evidence.

#### Scenario: Explicit Terraform terminology selects the linked module
- **GIVEN** the nearest Augx project links coding-standards/terraform
- **WHEN** a prompt asks about Terraform, HashiCorp Terraform, or HCL configuration
- **THEN** refresh SHALL select the linked Terraform module's current rules

#### Scenario: Terraform source and variable suffixes select the linked module
- **GIVEN** the nearest Augx project links coding-standards/terraform
- **WHEN** a prompt refers to a .tf, .tfvars, .tf.json, or .tfvars.json path in any letter case
- **THEN** refresh SHALL select the linked Terraform module's current rules

#### Scenario: Generic JSON does not infer Terraform
- **GIVEN** the nearest Augx project links coding-standards/terraform
- **WHEN** a prompt refers only to a generic .json path without Terraform or HCL context
- **THEN** refresh SHALL NOT select the Terraform module based only on that suffix
