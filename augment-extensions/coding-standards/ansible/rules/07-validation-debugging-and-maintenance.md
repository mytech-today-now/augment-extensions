# 7. Validation, Debugging, and Maintenance

Choose checks that match the risk and execution environment. Static validation, simulated execution, isolated integration tests, and production approvals provide different evidence. None alone proves that an automation change is safe. See [idempotency and command tasks](04-idempotency-and-command-tasks.md), [targeting, execution, and recovery](05-targeting-execution-and-recovery.md), and [sources.md](../sources.md).

## Layer validation

- **Syntax checks** parse playbooks and resolve some role and task structure. They do not verify connectivity, remote state, collection compatibility in every environment, or runtime outcomes.
- **Inventory inspection** can list groups and hosts and help verify patterns. Dynamic inventory plugins may execute code or contact external systems, so use only approved sources and an appropriate environment.
- **Linting** with a project-approved `ansible-lint` version can find style, portability, and selected safety issues. Follow the project's configuration and review suppressed rules. A clean lint run does not replace design review or runtime testing.
- **Check mode** estimates changes only for tasks and plugins that support it. Tasks based on registered values or unsupported commands can be skipped or behave differently. Inspect those gaps rather than treating `--check` as a guaranteed dry run.
- **Diff mode** can make file changes easier to review and can expose secrets. Use it only where output is appropriately protected.
- **Role or playbook tests** can use unit, integration, or scenario-based harnesses already accepted by the consumer. Molecule is an option when the project has selected and pinned it; it is not a universal dependency or a substitute for production-specific checks.
- **Execution-environment validation** should use the same Ansible Core version, Python runtime, collections, plugins, and system dependencies that the consuming project will run.

```sh
ansible-inventory -i inventory.ini --graph
ansible-playbook --syntax-check -i inventory.ini site.yml
```

Use only an approved static or isolated inventory for these checks. Dynamic inventory plugins can have behavior beyond parsing a text file.

## Review the operational plan

Before an approved execution, inspect the exact command, configuration, inventory source, host pattern, limit, privilege escalation, tags, concurrency, and change window. Review expected changes and destructive operations. Confirm the rollback or forward-recovery procedure and who can stop the run. A successful syntax check does not validate target intent.

Do not test examples from this module against real or configured hosts. Use disposable local fixtures or an isolated environment if executable behavior must be tested, and keep that evidence distinct from static validation.

## Debug without broadening risk

- Reproduce a problem with the smallest inventory and task set that retains the failure condition.
- Inspect the exact Ansible Core and collection versions, configuration sources, inventory result, and relevant task output.
- Use verbosity and debug output sparingly. Protect logs and avoid printing registered values or task variables that could contain credentials or sensitive host data.
- Distinguish controller parsing and plugin-loading errors from target connection errors, module failures, changed-state reporting, and handler behavior.
- After partial failure, record which hosts and tasks completed before retrying. Do not rerun a non-idempotent step until its effects are understood.

## Maintain dependencies and compatibility

- Pin Ansible Core, Python, collections, and execution-environment dependencies using the consuming project's package and lock conventions.
- Upgrade deliberately. Review Ansible Core porting guides, collection release notes, deprecated options, plugin behavior, and changed defaults.
- Keep playbooks, inventories, and role interfaces in version control. Review changes to target patterns, privilege, state, handler notifications, tags, and secret handling as behavioral changes.
- Recheck current official documentation when adding a feature or changing a supported baseline. The [sources index](../sources.md) links to current documentation entry points but is not a frozen compatibility matrix.
