# 1. YAML, Playbooks, and Compatibility

Use this rule when creating or reviewing YAML playbooks and related Ansible files. Apply project YAML conventions when they are stricter. See [content structure and roles](02-content-structure-and-roles.md) for file responsibilities and [validation, debugging, and maintenance](07-validation-debugging-and-maintenance.md) for checks.

## Write readable YAML

- Use consistent two-space indentation, one mapping or sequence item per line, and blank lines between distinct plays, blocks, and tasks.
- Start standalone YAML documents with `---` when the project convention or parser expects it. Keep one logical document per file unless a documented workflow requires multiple documents.
- Quote strings when YAML could interpret them as booleans, numbers, timestamps, or special syntax. Quote file modes such as `"0640"`; preserve intended types for ports, counts, booleans, lists, and mappings.
- Use folded or literal block scalars for long text instead of deeply nested inline values. Avoid YAML anchors when they make task intent or variable ownership harder to follow.
- Keep Jinja expressions in the value position where practical. Avoid embedding complicated conditionals, filters, or several variable lookups inside one scalar.
- Put comments beside the configuration they explain. Explain why a non-obvious option exists and what operational constraint it represents.

```yaml
---
- name: Configure a selected service group
  hosts: service_nodes
  gather_facts: false
  tasks:
    - name: Ensure the example package is present
      ansible.builtin.package:
        name: example-service
        state: present
```

This is a style illustration. A real project must confirm the package module, package name, target platform, and supported Ansible Core version.

## Make each playbook easy to inspect

- Give every play and task a concise `name` that describes its action or intent. Name blocks and handlers as well.
- Keep playbooks focused on orchestration: host selection, high-level sequencing, role calls, and small project-specific tasks. Move repeated or cohesive task sets into roles or imported task files.
- Use fully qualified collection names such as `ansible.builtin.copy` and `ansible.builtin.service`. This makes the source collection visible and reduces ambiguity when another collection has a similarly named plugin.
- Set meaningful state values explicitly where a module offers `state`, such as `present`, `absent`, `started`, or `restarted`. Do not rely on a default that hides the desired end state.
- Prefer named variables, lists, and mappings over long inline task expressions. Keep command arguments and paths easy to review.
- Keep tags small and descriptive. A tag is a selection mechanism, not proof that prerequisites, handlers, or dependencies will run when a user selects only part of a playbook.

## Match the supported Ansible release

Ansible behavior depends on the Ansible Core release, collections, plugins, Python environment, connection method, and managed-node capabilities. Before using a keyword, parameter, filter, module, plugin, or role argument feature:

1. Identify the version pinned by the project or execution environment.
2. Check that the feature is available in that version and in the required collection.
3. Run the project's syntax and lint checks with the same environment used by CI or deployment.
4. Review collection release notes and migration guidance before upgrading.

Do not infer the installed version from a globally available `ansible` command, from the `latest` documentation URL, or from the version used in a development container. Ansible Core contains built-in content, while community and vendor collections are separately distributed dependencies. Installing Ansible Core does not install every collection module or plugin.

## Keep project assumptions visible

Do not prescribe one directory tree, inventory source, transport, operating system, Python version, or delivery process for every project. Follow the consuming repository's documented conventions. When a project uses a nonstandard layout or inventory plugin, document how it is discovered and how reviewers can validate it safely.

For source references and the documentation review date, see [sources.md](../sources.md). The `latest` and `devel` pages are useful starting points, not a compatibility promise.
