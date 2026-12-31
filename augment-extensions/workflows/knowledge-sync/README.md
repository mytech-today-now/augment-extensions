# Knowledge Sync Workflow

Project-agnostic guidance for keeping project documentation, knowledge bases, decision records, and linked Augment modules aligned with verified code and process changes.

## Overview

This workflow helps an agent identify which knowledge may be stale after a meaningful change, compare proposed updates with authoritative evidence, preserve user-authored and historical content, and record what was validated or left unresolved. It uses the consuming project's existing tools and authority rules. It does not require a particular documentation system.

The workflow is static guidance. Linking it does not scan a project, change documents, refresh modules, or synchronize external systems. The agent and project owner decide which records to inspect and update.

## Key Benefits

- Map canonical sources, generated outputs, summaries, local overrides, owners, and update mechanisms.
- Tie each proposed knowledge update to a concrete change and evidence.
- Separate verified facts from assumptions, stale information, conflicts, and unknowns.
- Preserve the history and context of durable decisions.
- Use existing generators for generated documents and avoid broad rewrites.
- Review linked Augment modules without silently replacing local customizations.
- Leave a review record that identifies completed work, deferred items, and needed owner input.

## Installation

Link the static guidance from a project using an Augx package that contains this module:

```sh
augx link workflows/knowledge-sync
augx search knowledge-sync
augx list --linked
augx show workflows/knowledge-sync README.md
```

The terminal manager can also search for the module, display its declared guidance, and manage its link through the generic workflow controls. Check the installed CLI help for the behavior supported by that version. Unlink with `augx unlink workflows/knowledge-sync` when the guidance is no longer needed.

## Usage

1. Read repository instructions and map relevant sources, owners, versions, local overrides, and generators.
2. Review a meaningful code or process change and use its diff, task or change record, configuration, tests, and owner input as evidence.
3. Map material impacts to records that may need review. A changed file does not automatically imply a documentation change.
4. Reconcile each fact against implementation and authoritative records. Resolve unclear precedence with the accountable owner before editing.
5. Make the smallest accurate update. Regenerate generated documents with their owning tool and preserve prior decision history.
6. Review linked Augment modules for relevance and local changes. Apply a module update only under the consuming project's approval process.
7. Re-read the result, verify links and generated outputs, and record completed, deferred, conflicting, and unknown items.

Start with the [knowledge map](rules/01-knowledge-map.md), then follow the [change impact](rules/02-change-impact.md), [reconciliation](rules/03-reconcile-facts.md), [decision history](rules/04-decision-history.md), [project knowledge update](rules/05-update-project-knowledge.md), [linked module review](rules/06-review-linked-modules.md), and [validation and closeout](rules/07-validate-and-close.md) rules as they apply. The [synthetic review](examples/knowledge-change-review.md) illustrates a partial reconciliation. The [synchronization record](templates/synchronization-record.md) is a fill-in template, not a required project format.

## Related Workflows

- [Documentation](../documentation/README.md) focuses on authoring, evidence-checking, and validating selected README, module guide, example, and decision-record updates. Use Knowledge Sync for the broader source map and cross-record reconciliation.
- [ADR Support](../adr-support/README.md) and [Decision Layer](../decision-layer/README.md) can help with durable decision records or typed judgments. Use them only when the project needs those practices. A judgment does not establish source authority or approve a change.
- [OpenSpec](../openspec/README.md) records proposed and specified behavior when a consuming project uses OpenSpec. It does not replace that project's documentation inventory or task tracker.
- [Beads](../beads/README.md) tracks live tasks when configured by the consuming project. Do not infer current task state from static documentation.
- [Cross-Platform](../cross-platform/README.md) describes module exports and mirrors. Exporting or linking shared guidance does not update project-specific knowledge automatically.

These modules are optional companions, not dependencies.

## Scope and Limits

Do not assume which file or person is authoritative. Follow documented project precedence, and ask the accountable owner when precedence or approval is unclear. Preserve conflicting or locally customized records until an authorized resolution is available. Do not claim synchronization is complete while material evidence is missing or a conflict remains unresolved.

Keep sensitive information out of review notes unless the project explicitly requires it and provides an appropriate protected location. This module provides no scanner, updater, provider call, service, or runtime automation. Examples are synthetic and do not define production policy.

## Contents

- [Establish the knowledge map](rules/01-knowledge-map.md)
- [Assess change impact](rules/02-change-impact.md)
- [Reconcile facts before editing](rules/03-reconcile-facts.md)
- [Maintain decision history](rules/04-decision-history.md)
- [Update project knowledge](rules/05-update-project-knowledge.md)
- [Review linked Augment modules](rules/06-review-linked-modules.md)
- [Validate and close the loop](rules/07-validate-and-close.md)
- [Synthetic change review example](examples/knowledge-change-review.md)
- [Synchronization record template](templates/synchronization-record.md)

## Character Count

Character Count: 34,518 characters across all module files. This value is maintained with `augment.characterCount` in [module.json](module.json).

## Version

Module version: 1.0.0.
