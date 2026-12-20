# Ansible Coding Standards Specification

## Purpose

Provide project-agnostic standards for authoring and reviewing Ansible automation, with static examples bounded by each consuming project's supported versions, collections, platforms, inventory, security, and delivery policies.

## Requirements

### Requirement: Project-agnostic Ansible coding standards

The `coding-standards/ansible` module SHALL provide accurate, project-agnostic guidance for authoring and reviewing Ansible automation. It SHALL keep consuming-project versions, collections, platforms, inventory sources, execution environment, security policy, and delivery process authoritative. It SHALL distinguish Ansible Core from separately installed collections and avoid implying that every module or plugin is available in every installation.

#### Scenario: Apply Ansible guidance within the consuming project's baseline

- **WHEN** a user applies the Ansible coding-standards module to a project
- **THEN** guidance covers YAML and playbook structure, artifact responsibilities, variables and precedence, idempotency, targeting, concurrency, privilege, recovery, secrets, collection provenance, validation, and maintenance
- **AND** version-sensitive features are checked against the project's supported Ansible Core release and installed collections
- **AND** Python, Terraform, cloud, operating-system, and application-language policies remain governed by their own project standards

#### Scenario: Review static examples without contacting infrastructure

- **GIVEN** the module's example files are browsed or syntax-checked with its included static inventory
- **WHEN** the examples are reviewed
- **THEN** they contain no real credentials, live hosts, provider setup, or configured inventory targets
- **AND** browsing them does not execute playbooks or contact managed nodes
- **AND** the documentation states that syntax checks and check mode do not prove runtime safety
