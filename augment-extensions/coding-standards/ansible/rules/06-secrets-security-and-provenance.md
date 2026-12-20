# 6. Secrets, Security, and Provenance

Treat playbooks, inventories, plugins, templates, collections, callback output, and CI artifacts as part of the automation security boundary. See [targeting, execution, and recovery](05-targeting-execution-and-recovery.md) and [validation, debugging, and maintenance](07-validation-debugging-and-maintenance.md).

## Keep secret values out of source and output

- Use an approved secret manager or encrypted secret source. Ansible Vault can protect files and variables at rest, but decrypted values still require careful handling in tasks, plugins, editors, logs, and generated artifacts.
- Never commit plaintext credentials, private keys, tokens, vault passwords, or sensitive host data. Use documented ignore rules and secret scanning for local secret files.
- Use `no_log: true` on tasks whose inputs or results can expose secrets. Review loops, registered results, callbacks, debugging, error text, CI logs, fact caches, and diff output as additional disclosure paths. `no_log` is not a universal secret-handling system.
- Do not include secrets in task names, tags, file paths, command arguments, debug messages, assertions, or change summaries. Avoid `--diff` for sensitive resources unless output handling is approved.
- Keep vault password access in an approved credential store or controlled prompt. Do not commit password files or assume Vault encryption secures values after decryption.

## Protect transport and privilege boundaries

- Keep host key checking enabled for SSH connections. Manage trusted host keys through the project's approved process; do not turn off verification to work around a connection problem.
- Use approved transport security and certificate validation for network plugins and APIs. Avoid plaintext protocols and options that disable peer verification.
- Use least privilege for the control node, managed accounts, `become`, collection installation, and execution environment. Limit which automation identities can target sensitive inventories.
- Keep `ansible.cfg` and environment settings reviewable. A local or environment-specific config can change inventory, plugin paths, callbacks, logging, host key behavior, or privilege settings.

## Treat inputs and templates as untrusted

- Validate values that come from extra vars, API responses, dynamic inventory, user prompts, or external secret providers before using them in commands, paths, templates, URLs, or module arguments.
- Prefer structured module parameters to shell strings. Use `argv` for command arguments, and quote data according to the destination parser when a shell is required.
- Avoid enabling unsafe template behavior or loading plugins from untrusted paths. Do not render arbitrary Jinja supplied by users.
- Keep remote facts, task results, and debug output private when they contain identifying or operational data.

## Pin and review collection dependencies

- Use fully qualified collection names for clarity. A collection module, role, lookup, filter, callback, inventory plugin, or connection plugin may require a separately installed collection.
- Declare required collections in the project's supported `requirements.yml` or equivalent and pin versions or ranges according to its update policy. Test the exact resolved set in the execution environment.
- Review collection source, maintainers, release history, license, dependencies, and trust policy before installation. Do not install collections implicitly during a production run or from an unreviewed URL.
- Treat plugins as executable code with access to controller or managed-node context. Keep plugin search paths controlled and dependencies reproducible.

```yaml
- name: Make an approved request with a secret variable
  ansible.builtin.uri:
    url: "{{ approved_api_url }}"
    headers:
      Authorization: "Bearer {{ vault_api_token }}"
  no_log: true
```

The reserved endpoint and variable name are examples only. Obtain secret values through an approved source and review the module's output and logging behavior.

See [Ansible Vault](../sources.md#execution-safety-and-recovery), [inventory security](../sources.md#variables-and-inventories), and [collection usage](../sources.md#variables-and-inventories).
