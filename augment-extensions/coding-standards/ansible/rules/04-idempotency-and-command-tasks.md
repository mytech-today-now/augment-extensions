# 4. Idempotency and Command Tasks

Prefer modules that describe the state to enforce. Repeated application should converge on the same intended state and should report `changed` only when a meaningful change was made. See [targeting, execution, and recovery](05-targeting-execution-and-recovery.md) and [validation, debugging, and maintenance](07-validation-debugging-and-maintenance.md).

## Prefer declarative modules

- Use a purpose-built module for packages, users, services, files, templates, version control, or other supported resources instead of reproducing those operations with a shell command.
- State the desired end state explicitly. Use `present`, `absent`, `started`, and similar values where the module provides them.
- Use `template` or `copy` for managed files and handlers for dependent actions. Avoid appending repeated lines or running a command that creates duplicate state on every run.
- Read the module's idempotency and check-mode attributes for the project's installed version. Not every collection module has the same behavior.

## Constrain command and shell tasks

Use `ansible.builtin.command` when an external executable is unavoidable and shell parsing is not needed. Prefer its `argv` form to pass arguments as a list and avoid quoting and word-splitting surprises. Use `creates` or `removes` only when the file condition accurately models whether the command should run.

Use `ansible.builtin.shell` only when shell features such as pipelines or redirection are required. Treat its input as executable code. Quote interpolated values for the target shell, validate input against an allowlist, and do not assume Jinja escaping is shell escaping. For Windows targets, select the appropriate Windows module rather than assuming POSIX shell behavior.

```yaml
- name: Read a version from a fixed executable
  ansible.builtin.command:
    argv:
      - /usr/local/bin/example-tool
      - --version
  register: example_version_result
  changed_when: false
  failed_when: example_version_result.rc != 0
```

The executable and success contract must be reviewed for the actual target platform before use.

For every command or shell task:

- Document why no purpose-built module can express the operation.
- Set `changed_when` from observable output or a precise state check when the command's default change reporting is misleading.
- Set `failed_when` only to reflect a documented success contract, including expected return codes and output. Do not hide errors with `ignore_errors` merely to keep a play green.
- Capture and consume registered fields deliberately. Do not print results containing secrets or sensitive data.
- Bound retries and execution time using controls supported by the target release. Avoid repeating a non-idempotent command unless its repeated effects are understood.

## Report change and failure honestly

Ansible uses a task's `changed` and `failed` results to decide whether handlers run, whether a play continues, and what the operator sees. Do not use `changed_when: false` just to make output look clean when the command changes state. Do not use `failed_when: false` as generic error suppression. Validate return codes and outputs against the command's documented contract.

## Treat check and diff modes as partial evidence

`--check` is a simulation for modules that support it. Tasks can be skipped or provide incomplete predictions when they depend on registered results or unsupported modules. Some tasks can explicitly override check-mode behavior. `--diff` can reveal sensitive file content in terminal or CI logs. Review the support of each module and plugin, avoid forcing normal execution from a dry run without a strong reason, and combine static review with a disposable test environment when behavior matters.

See [command and shell references](../sources.md#execution-safety-and-recovery) and [official check-mode guidance](../sources.md#execution-safety-and-recovery).
