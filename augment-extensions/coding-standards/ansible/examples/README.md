# Ansible Examples

These examples are static teaching material. They use Ansible Core built-ins and reserved documentation values. They do not install packages or collections, include credentials, define a real endpoint, or target a real inventory.

## Contents

- `inventory.ini` and `group_vars/example_managed_nodes.yml`: a representative static inventory and group variables. The address is from the documentation-only `192.0.2.0/24` range.
- `site.yml` and `roles/service_config/`: a small role with a documented defaults interface, a validated input, a template, and a handler notified by a change.
- `failure-handling.yml`: a bounded command example with explicit changed and failed reporting, retries, and block recovery sections. The command path is intentionally illustrative and is not expected to exist.
- `secret-reference.yml`: a request to a reserved `.invalid` host using an externally supplied variable and `no_log`. No token value is included.

## Prerequisites and intended validation

For syntax-only inspection, use a local Ansible Core installation compatible with the options in the examples. Run commands from this directory and pass only the included static inventory:

```sh
ansible-inventory -i inventory.ini --graph
ansible-playbook --syntax-check -i inventory.ini site.yml
ansible-playbook --syntax-check -i inventory.ini failure-handling.yml
ansible-playbook --syntax-check -i inventory.ini secret-reference.yml
```

These commands inspect inventory or syntax. They do not prove runtime behavior, collection compatibility, or safety. Do not execute these playbooks against a real or configured inventory. The service example can write a file and restart a service if it is deliberately run on a managed host. The command example invokes a path that is not supplied. The secret example has no credential and its `.invalid` destination is reserved, but task plugins and local configuration still belong to the review boundary.
