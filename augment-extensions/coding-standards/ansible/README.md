# Ansible Coding Standards

Project-agnostic guidance for authoring and reviewing Ansible automation. The consuming project's supported Ansible and Python versions, approved collections, operating systems, inventory sources, execution environment, security policy, and deployment process remain authoritative.

## Overview

Ansible Core provides the command-line automation engine and built-in modules and plugins. Other content is distributed separately, often through collections. Do not assume a module or plugin exists because Ansible Core is installed. Confirm collection dependencies and versions in the consuming project's execution environment. Ansible playbooks and many variable files use YAML, but Ansible is an automation system with its own inventory, plugin, precedence, and execution behavior. General Python, Terraform, cloud, operating-system, and application-language standards remain separate.

This module does not select a minimum Ansible Core, Python, or platform version. Check each feature against the supported release and configured execution environment before adopting it. The linked `latest` and `devel` references describe their current documentation targets and do not promise compatibility with every project.

## Contents

### Rules

1. `rules/01-yaml-playbooks-and-compatibility.md` covers YAML style, readable playbooks, names, explicit intent, and compatibility.
2. `rules/02-content-structure-and-roles.md` explains playbooks, roles, handlers, inventories, variables, templates, and files.
3. `rules/03-variables-and-control-flow.md` covers variables, facts, registered results, templates, conditions, loops, tags, reuse, delegation, and precedence.
4. `rules/04-idempotency-and-command-tasks.md` covers declarative state, command and shell tasks, result reporting, and check-mode limits.
5. `rules/05-targeting-execution-and-recovery.md` covers inventory targeting, privilege, batching, ordering, handlers, retries, timeouts, and recovery.
6. `rules/06-secrets-security-and-provenance.md` covers secret handling, transport, untrusted data, privilege boundaries, and collection provenance.
7. `rules/07-validation-debugging-and-maintenance.md` covers validation, testing, debugging, execution environments, dependency management, and upgrades.

Use the rule links and [sources.md](sources.md) as a starting point. Follow links for the Ansible Core release and collections actually used by the project.

## Usage

Link this module with:

```sh
augx link coding-standards/ansible
```

In `augx gui`, search for `Ansible`, `ansible-standards`, `ansible-core`, or `ansible playbooks`. The generic module manager can display the README, rules, source index, and examples as text. Browsing and linking do not execute playbooks or contact managed nodes.

## Setup

No Ansible installation is required to read or link this guidance. The consuming project selects and validates its Ansible Core, Python, collection, inventory, and execution-environment requirements.

## Examples

The examples are review material. They use the `ansible.builtin` namespace and contain no real hosts, secrets, endpoints, or provider configuration. `inventory.ini` uses a reserved documentation address. The service role demonstrates a configuration template and notified handler; it can change a host if deliberately run against one.

Prerequisites for syntax-only review are an installed `ansible-core` release that supports the used built-in module arguments and a local checkout of this directory. From `examples/`, inspect the static inventory and run only syntax validation if the consuming project permits it:

```sh
ansible-inventory -i inventory.ini --graph
ansible-playbook --syntax-check -i inventory.ini site.yml
ansible-playbook --syntax-check -i inventory.ini failure-handling.yml
ansible-playbook --syntax-check -i inventory.ini secret-reference.yml
```

These commands are not runtime tests. Do not run the examples against a configured, shared, production, or otherwise real inventory. Check-mode output is also not a safety guarantee. The secret example requires a `vault_api_token` value from an approved encrypted or external secret source if it is adapted for execution; no credential is included here.

## References and maintenance

The source index records official Ansible documentation checked on 2026-12-20. Documentation pages under `latest` and `devel` can change. Recheck the behavior and option availability against the consuming project's supported Ansible Core version before changing production automation.

## Character Count: 47,877 characters

The number in this heading is the recursive character count calculated from all files in this module with the repository's canonical utility.

## Version

This module is version 1.0.0. See [CHANGELOG.md](CHANGELOG.md) for its initial scope.
