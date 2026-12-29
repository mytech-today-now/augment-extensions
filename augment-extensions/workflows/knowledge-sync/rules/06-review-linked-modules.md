# Review Linked Augment Modules

Shared Augment guidance and project-specific knowledge serve different purposes. Review linked modules when the change affects their use, when a module update is proposed, or when the consuming project requires a link review. A link does not synchronize project documentation automatically.

## 1. Inspect the current link state

Use commands supported by the installed CLI and check its help when syntax or behavior is uncertain. The current Augx CLI documents these inspection commands:

```sh
augx list --linked
augx show linked
augx show workflows/knowledge-sync README.md
augx version-info workflows/knowledge-sync
augx diff workflows/knowledge-sync
augx check-updates
```

Use the consuming project's actual module IDs. Record the linked version, source version, relevant declared files, local override or mirror state, and any update source that the CLI reports. Do not assume that a global installation means a module is linked in the current project.

Record these facts separately when available:

- The version linked to the current project.
- The source version and files available to the installed CLI.
- Any local customization, copy fallback, mirror, or unresolved link.
- The evidence and policy that make an update relevant or approved.

## 2. Decide whether an update is relevant

Compare the module's current and proposed guidance with the change and the project's documented rules. Identify which local procedures or decisions might be affected. A version being available does not establish that it is relevant or approved. Treat source version, linked version, and local customization as separate facts.

If a link points to missing content, metadata is inconsistent, or a local edit is present, preserve the target and investigate before refreshing. Do not infer ownership from the filename or silently replace the customized content.

## 3. Respect the approval boundary

Follow the consuming project's approval policy before changing links or module versions. If a targeted update is approved and local state can be preserved, use the installed CLI's documented targeted operation and review its diff. Do not run a broad `augx update` as part of this workflow because it can update multiple linked modules.

Commands such as `augx upgrade <module>` and `augx unlink <module>` change project state. Run them only when the project policy and user authorization allow that action. Confirm the exact operation with installed help before acting. Keep module changes separate from edits to project-specific documentation.

## 4. Keep shared and local knowledge distinct

Shared module rules describe reusable guidance. A consuming project's README, decision log, runbook, or local override records that project's own choices and configuration. When shared guidance changes, review local knowledge for impact, but do not copy shared content into local records or rewrite local policy without need and authority.

Record whether the module review was completed, deferred, or blocked, what evidence was compared, and which owner or approval is needed. Do not claim that a module update has propagated beyond the surfaces you actually inspected.
