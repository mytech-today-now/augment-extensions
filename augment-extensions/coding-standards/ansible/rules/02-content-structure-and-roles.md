# 2. Content Structure and Roles

Place each Ansible artifact where the project's invocation, role search path, and inventory conventions can find it. Ansible defines recognized directories and loading behavior, but a project does not need every directory or one universal repository shape. See [YAML, playbooks, and compatibility](01-yaml-playbooks-and-compatibility.md), [variables and control flow](03-variables-and-control-flow.md), and [the roles reference](../sources.md#concepts-and-playbooks).

## Assign one responsibility to each artifact

- **Playbooks** describe plays: target patterns, privilege, fact gathering, broad execution strategy, and ordered roles or tasks. Keep one orchestration entry point focused on one operational purpose when that improves review.
- **Plays** map a task sequence or roles to selected inventory hosts. A play can define variables and execution keywords, but avoid turning it into an unstructured repository for every setting.
- **Tasks** perform one understandable action. Use separate tasks for validation, state changes, and verification so output identifies where a run stopped.
- **Handlers** respond to notifications after a task reports `changed`. Use them for actions that should occur after a related change, such as restarting a service after a validated configuration file changes.
- **Roles** group reusable tasks, handlers, defaults, templates, files, and optional metadata. A role should have a small, documented interface and should not silently take over unrelated host configuration.
- **Collections** package roles, modules, plugins, and playbooks under a namespace. Keep collection dependencies explicit and confirm their installation in the target execution environment.
- **Inventory** identifies managed nodes and groups and can carry connection data. Keep separate environment inventories or sources where that reduces accidental cross-environment targeting.
- **`group_vars` and `host_vars`** supply values to groups and individual inventory hosts. Keep host-specific overrides exceptional and documented.
- **`defaults`** provides role defaults that callers can override. Treat documented defaults as the public role interface.
- **`vars`** supplies role variables with stronger precedence than defaults. Use it for implementation details only when that precedence is deliberate; do not hide ordinary caller inputs here.
- **`templates`** contains Jinja templates rendered for a target. **`files`** contains static files copied or otherwise used by tasks. Keep source paths unambiguous and avoid mixing secrets into either directory.
- **`vars_files` and included task files** can split content when that makes ownership, review, or conditional loading clearer. Avoid a maze of tiny includes that hides execution order.

## Design a role interface

- Prefix inputs with the role or domain name to avoid collisions with other roles and inventory variables.
- Document each input's type, purpose, accepted values, default, and whether it contains sensitive data.
- Put caller-configurable values in `defaults/main.yml`. Keep derived values in a task-local expression or a documented internal variable rather than exposing incidental implementation details.
- Validate important inputs before making changes. Ansible role argument specifications can provide structured validation when supported by the consumer's Ansible Core version; use a simple `assert` task when that is the project's compatible pattern.
- Make platform and collection requirements explicit. A role that expects a particular service manager, package module, or collection should state that requirement and should not pretend to be portable.
- Avoid hidden side effects during role inclusion. Prefer reviewable task ordering and explicit `import_role` or `include_role` decisions. Static imports are parsed earlier; dynamic includes can be conditional at run time. Verify exact behavior in the supported release.
- Keep dependencies in role or collection metadata only when they are intentional and versioned. Avoid undeclared network downloads as part of a task.

```yaml
# roles/service_config/defaults/main.yml
service_config_path: /etc/example-service/service.conf
service_config_port: 8080
```

Keep these caller-facing inputs documented and validate values before using them in a state-changing task.

## Reuse without over-generalizing

Extract a role when several playbooks share a coherent responsibility or a repository needs a stable interface. Do not create a role for every single task merely to match a template. Do not make a role configurable through a large set of ambiguous booleans and override variables. Prefer a small number of explicit inputs and a predictable result.

Place inventories, variable files, and roles according to the consuming project's layout. The example tree in [examples/README.md](../examples/README.md) is illustrative only and is not a required repository structure.
