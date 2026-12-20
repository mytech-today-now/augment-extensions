# Source References

Official Ansible documentation was checked on 2026-12-20. Pages under `latest` and `devel` describe those documentation branches; they are not a compatibility guarantee for every installed Ansible Core release. Confirm details against the consumer project's pinned version and collections.

## Concepts and playbooks

- [Ansible concepts](https://docs.ansible.com/projects/ansible/latest/getting_started/basic_concepts.html): control nodes, managed nodes, inventories, plays, roles, tasks, handlers, modules, plugins, and collections.
- [Using Ansible playbooks](https://docs.ansible.com/projects/ansible/latest/playbook_guide/): playbook syntax and execution, variables, templating, loops, delegation, conditionals, blocks, handlers, error handling, tags, and reuse.
- [General tips](https://docs.ansible.com/projects/ansible-core/devel/tips_tricks/ansible_tips_tricks.html): simplicity, version control, naming, explicit state, FQCNs, and inventory organization.
- [Roles](https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_reuse_roles.html): role layout, reuse, argument validation, and role dependencies.
- [Templating](https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_templating.html): Jinja rendering and control-node template processing.

## Variables and inventories

- [Using variables](https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_variables.html): variable types, registered results, facts, locations, precedence, and scoping.
- [Building Ansible inventories](https://docs.ansible.com/projects/ansible/latest/inventory_guide/): static and dynamic inventories, groups, host and group variables, patterns, connection setup, and host key checking.
- [Using collections in a playbook](https://docs.ansible.com/projects/ansible/latest/collections_guide/collections_using_playbooks.html): collection installation and FQCN references for modules, roles, and plugins.

## Execution safety and recovery

- [Validating tasks: check mode and diff mode](https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_checkmode.html): supported simulation and diff behavior, including limits for tasks that depend on registered results.
- [Error handling in playbooks](https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html): failure and changed reporting, blocks, handlers, unreachable hosts, and play abort controls.
- [Controlling playbook execution](https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_strategies.html): strategies, forks, serial batches, throttling, ordering, and run-once behavior.
- [Ansible Vault](https://docs.ansible.com/projects/ansible/latest/vault_guide/vault.html): encrypted variables and files, password sources, and the limits of encryption after decryption.
- [ansible.builtin.command](https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/command_module.html): argument handling, `argv`, return values, and command behavior without shell parsing.
- [ansible.builtin.shell](https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/shell_module.html): shell execution, platform scope, and partial check-mode support.
