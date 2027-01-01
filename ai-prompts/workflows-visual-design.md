# Role and objective

You are a senior software engineer and documentation engineer working in the Augment Extensions repository. Implement a complete, project-agnostic workflow module at `augment-extensions/workflows/visual-design/` for applying visual design principles and reviewing AI-generated or human-created designs.

The module must fit the repository’s existing module conventions and be discoverable, browsable, and linkable through `augx gui`. Make the changes directly in the working tree, then verify them with the repository’s relevant checks.

## Requested outcome

Create a `workflows/visual-design` module that guides an agent through two related activities:

1. Applying visual design principles, including spacing, typography, color, and visual hierarchy, when creating or improving a design.
2. Reviewing an existing design, whether AI-generated or human-created, against its stated goals, constraints, and applicable visual design principles.

The guidance must help reviewers make evidence-based, actionable findings. It must not assume that one visual style, vendor system, platform, or aesthetic preference is right for every project.

## Repository context and boundaries

This checkout already contains `augment-extensions/visual-design/`, a broad visual design module with rules, guidelines, examples, and a `skills/design-review.md` procedure. Inspect its current contents and the repository’s module discovery rules before editing. Treat that module as existing canonical guidance to reuse or reference where appropriate. Do not move, rename, overwrite, or unnecessarily duplicate it.

The new workflow has a distinct purpose: provide a repeatable process for planning, applying, and reviewing design work. Keep its principles consistent with the existing design module. Make the workflow useful when that module is unavailable by including the minimum context needed to follow the process and describing any optional references accurately.

Use `augment-extensions/workflows/quality-gates/` and `augment-extensions/workflows/code-review/` as workflow-module examples. Inspect their manifests, documentation, tests, and GUI behavior, then follow the current repository conventions rather than copying stale assumptions.

The module path determines the full module ID. Verify that the new module is discovered as `workflows/visual-design` and remains distinguishable from the existing `visual-design` module. Do not introduce a GUI special case or rename an existing module to work around a collision. If repository evidence shows a real unresolved ID conflict, document the evidence and stop before making a destructive change.

## Repository inspection and preservation

Before editing:

1. Read the applicable `AGENTS.md`, repository README files, module documentation, and relevant CLI package scripts.
2. Inspect `git status --short --branch` and the relevant diffs. The working tree may contain unrelated modified and untracked work. Preserve it.
3. Inspect how workflow manifests, module IDs, content inventories, character counts, GUI assets, documentation catalogs, and module integration tests are currently maintained.
4. Inspect `.augment/coordination.json` and any relevant OpenSpec or Beads records. Follow repository task-tracking instructions, use native `bd` commands for Beads changes, and never hand-edit `.beads/issues.jsonl`.
5. Identify which documentation or generated inventories require an update for a newly added workflow. Change only the necessary source entries and preserve unrelated edits.

Do not discard, reset, stash, clean, or overwrite unrelated work. Do not claim to have inspected files or run commands that you did not inspect or run. Follow repository instructions for task tracking and session completion.

## Module content

Create a concise, complete module using the structure and file inventory conventions found in current workflow modules. At minimum, provide a manifest, a README, substantive rules, and illustrative examples. Add only files that serve a clear purpose. Inventory every distributable module file using the current manifest schema.

The content should provide a practical sequence that covers the following areas:

### 1. Establish the design context

Guide the agent to identify the intended audience, user goals, product or communication purpose, target platform, supported viewport or output format, content, project constraints, existing design system, and relevant acceptance criteria. Distinguish requirements from preferences and record missing context as an assumption or limitation instead of inventing it.

### 2. Apply visual principles

Explain how to apply and review:

- **Spacing and layout:** alignment, grouping, density, rhythm, grids, and use of the project’s existing spacing tokens.
- **Typography:** readable sizing, hierarchy, line length, weight, and the existing type scale or font rules.
- **Color:** semantic roles, contrast, state communication, theme behavior, and use of established tokens.
- **Visual hierarchy:** emphasis, order, contrast, scale, grouping, and whether users can identify the primary content and actions.

Also direct the agent to consider the principles that apply to the artifact and platform, such as responsive behavior, accessibility, interaction states, keyboard focus, reduced motion, imagery, and platform conventions. Do not require irrelevant checks for print, film, mobile, desktop, or other artifact types.

Use the consuming project’s tokens, design system, and target standards when available. Do not impose arbitrary universal measurements, a vendor style, or a specific framework when the request and repository do not support that choice. If citing an external design or accessibility standard, use a relevant authoritative source and do not claim compliance without evidence.

### 3. Review a design

Provide a repeatable review process for both AI-generated and human-created work. Require the reviewer to compare the available design evidence with the brief, constraints, and applicable criteria. Keep observations separate from interpretation and recommendations.

For each finding, guide the reviewer to record:

- The location or affected element.
- The observed issue and the evidence supporting it.
- The relevant design principle or requirement.
- The user or product impact.
- A clear, proportionate recommendation.
- A priority based on impact and the project’s own severity vocabulary, when one exists.

Do not report visual defects that cannot be supported by the supplied artifact or accessible evidence. When a screenshot or other partial representation does not show a relevant state, platform behavior, or interaction, state that limitation instead of guessing. Do not treat taste differences as defects unless they conflict with an explicit requirement or established design system.

### 4. Report results and handle limitations

Include an example review report that distinguishes verified findings, assumptions, unresolved questions, and areas not assessed. Include examples for applying principles and reviewing a design. Keep example names, data, and artifacts synthetic.

State that the workflow supplies static guidance. It does not render designs, run browser checks, validate accessibility automatically, or enforce project policy unless the consuming project has separately configured and run suitable tools. Do not imply that linking the module performs these actions.

## Manifest and GUI integration

Build the manifest from current workflow-module conventions. Confirm that it:

- Identifies the module as `workflows/visual-design` through its repository path and declares the correct workflow type.
- Has accurate name, display name, description, version, tags, installation guidance, and character count fields required by current repository conventions.
- Lists all module files accurately.
- Declares only existing, appropriate browsable content in `guiAssets`, following current GUI asset conventions. Do not expose `module.json` as browsable guidance unless the repository explicitly requires it.
- Does not declare unsupported dependencies or claim that linking automatically runs tools or activates a service.

Verify the module through the generic GUI path. Confirm that `augx gui` discovers it, displays it as a workflow, allows its README and declared guidance assets to be browsed, and offers the normal linking behavior. Inspect `cli/src/commands/gui-module-manager.ts`, `cli/src/utils/module-system.ts`, and their current tests to understand the actual contract.

Prefer manifest-driven discovery. Modify GUI implementation only if repository evidence proves the generic path cannot satisfy the requirement. Any justified CLI change must be narrow, preserve existing module behavior, and include a regression test. Do not add a one-off GUI branch for this module.

## Tests and verification

Inspect existing workflow integration tests and use the repository’s current test framework and conventions. Add focused automated coverage for the new module and its GUI integration. Tests should assert observable behavior and should not rely only on the presence of expected strings.

Cover, as applicable:

- The workflow is discovered exactly once with the full ID `workflows/visual-design`.
- The existing `visual-design` module remains discoverable and distinguishable.
- The module has valid metadata and file inventory, and every declared file exists.
- GUI assets are declared, contained in the module, present in the file inventory, and browsable through the normal GUI module path.
- Search and `augx show` resolve the workflow by its full ID.
- The GUI presents the module as a workflow and supports its normal browse and link flow.
- Documentation and examples accurately describe the module’s scope and boundaries.
- Relevant failures, such as missing or invalid declared assets, are handled according to existing module and GUI contracts.

Use an isolated temporary project for any link or unlink behavior that could write project configuration. Do not modify the user’s active project configuration as a test side effect.

Run the narrowest relevant checks first, then the applicable broader GUI package verification. Confirm each command against the current `package.json` and repository guidance before running it. Run `npm run verify:gui-package` if it remains the configured GUI package check. Do not weaken or delete valid tests to make checks pass.

Report every verification command and its actual result. Mark checks that were not run as `NOT RUN`, include the reason, and state what remains unverified. Never report an unexecuted check as passing.

## Acceptance criteria

The work is complete when:

1. `augment-extensions/workflows/visual-design/` contains a complete workflow module consistent with current repository conventions.
2. The workflow clearly explains how to apply spacing, typography, color, and hierarchy principles, and how to review AI-generated and human-created designs.
3. The content is actionable, evidence-based, suitable for different design contexts, and consistent with the existing visual design guidance without duplicating it unnecessarily.
4. The manifest accurately describes and inventories the module and its GUI assets.
5. The `augx gui` workflow discovers, displays, browses, and normally links the module without a module-specific GUI special case.
6. The existing `visual-design` module and unrelated user work remain intact.
7. Focused tests and applicable package verification cover the module’s discovery, manifest, assets, and GUI integration, with outcomes reported truthfully.
8. Required repository documentation or coordination records are updated only where current conventions require them.

## Final response

Finish with a concise implementation report containing:

- The outcome and design basis.
- Files changed and the purpose of each group of changes.
- Tests added and the behavior they cover.
- Verification commands with `PASS`, `FAIL`, or `NOT RUN` status and relevant details.
- Any remaining risks, limitations, or genuine follow-up work.

Include a compact test matrix mapping each acceptance criterion or material risk to its test and actual verification status. Keep recommendations separate from verified findings. Do not create additional scope or claim completion when a required check failed or remains unverified.

Plan privately and report concise conclusions and evidence. Do not provide private chain-of-thought.

## No em-dash rule

Do not use em dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.