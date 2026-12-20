# 3. Variables and Control Flow

Treat variables as an explicit interface between inventory, plays, roles, tasks, and templates. See [content structure and roles](02-content-structure-and-roles.md) for ownership and [idempotency and command tasks](04-idempotency-and-command-tasks.md) for result handling.

## Keep inputs predictable

- Use valid, descriptive variable names with letters, digits, and underscores. Prefix role-specific names to reduce collisions.
- Keep values in their native YAML types. Use booleans for flags, integers for counts and ports, lists for repeated values, and mappings for related settings. Quote strings that could be parsed as another YAML type.
- Define each input in one authoritative place when possible. Document deliberate environment-specific overrides and keep the final value understandable during review.
- Understand variable precedence before choosing a location. Extra variables and some more specific scopes can override role defaults and inventory values. Avoid relying on an obscure precedence interaction as an enforcement or security boundary.
- Use role defaults for the caller-facing baseline. Use `vars` only for values that intentionally should not be routinely overridden. Do not put credentials in ordinary defaults or source-controlled plaintext variables.
- Prefer explicit values to nested fallback chains. Use `default` only when absence is a supported state; do not let a missing required variable silently become an unsafe value.

## Distinguish variables, facts, and registered results

- Inventory and play variables represent configuration inputs. Facts describe the selected host or execution context and depend on whether fact gathering or a fact cache is enabled.
- A registered result is output from a task in the current run. Give it a clear name and check the fields that the module actually returns.
- A `set_fact` value is runtime state, not a substitute for a clear input interface. Keep its lifetime and any fact-cache behavior in mind.
- Avoid persisting or logging sensitive facts and registered results. A result can contain command output, headers, paths, or values that were not obvious from the task definition.
- Do not assume `ansible_facts` exist when fact gathering is disabled or a module changes only some facts. Check the play's fact-gathering and task behavior.

## Use Jinja and templates for clear transformations

- Keep templates mostly declarative. Render values from named variables and use filters and tests for simple, readable transformations.
- Avoid placing untrusted input directly into a shell command, URL, file path, template expression, or module option. Validate allowed values and use module parameters rather than string concatenation.
- Keep template output deterministic. Avoid time-dependent or environment-dependent values unless the desired state explicitly includes them.
- Use `when` expressions directly, without wrapping the whole expression in `{{ }}`. Compare like types and use explicit booleans. Split complex conditions into named facts or readable clauses.
- Guard optional values with a documented default or an explicit definedness check. Do not assume an undefined variable is an empty string or false.

## Use loops, tags, and reuse deliberately

- Loop over data structures with meaningful keys. Use `loop_control.label` when the full item would create noisy output or might include sensitive content.
- Prefer a loop over copy-pasted tasks when the operations are truly equivalent. Keep distinct actions separate when each needs different failure handling or review.
- Use tags for operator selection and workflow segmentation, not as a substitute for splitting unrelated deployment phases. Document tags required by maintenance commands.
- Choose static imports or dynamic includes based on when content must be parsed and whether the inclusion is conditional. Do not assume the two forms have identical tag or variable behavior.
- Use `delegate_to`, `run_once`, and local actions only when the execution host and variable context are clear. A delegated task can still interact with inventory variables and can create concurrency or privilege issues.

```yaml
- name: Ensure each approved service account exists
  ansible.builtin.user:
    name: "{{ account.name }}"
    state: present
  loop: "{{ service_accounts }}"
  loop_control:
    label: "{{ account.name }}"
  when: service_accounts is defined
```

The consuming project must define and validate `service_accounts`; this pattern does not make arbitrary account data safe.

See [using variables](../sources.md#variables-and-inventories), [templating](../sources.md#concepts-and-playbooks), and the examples for a small role interface.
