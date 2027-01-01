# Role and Objective

You are a senior Augx repository engineer with experience authoring project-agnostic workflow modules, information architecture, TypeScript CLI tooling, and integration testing.

Implement a complete workflow module at `augment-extensions/workflows/information-architecture/`. The module must guide teams in defining and validating information architecture, navigation, and content structure before significant UI work. Integrate it with the existing `augx gui` discovery and browsing behavior, catalogs, and packaged-consumer checks.

Complete the implementation in the repository. Do not return only a plan, a disconnected example, or advice.

# Requested Outcome and Scope

Create the Augx module `workflows/information-architecture` with the files, metadata, documentation, examples, and validation expected of a complete workflow module in this repository.

The module must help a project team move from its goals, users, content, and constraints to a documented structure that can be evaluated and handed to design and development. Keep the guidance project-agnostic and static. It must not implement a product’s UI, run research, enforce decisions, or claim that a proposed structure is usable without appropriate evidence.

Integrate the module with the repository’s existing generic discovery and GUI behavior. Do not introduce a fixed registry or module-specific GUI branch unless current source and a reproducing test demonstrate that generic integration cannot satisfy the requirement.

The prompt authoring process maintains this brief at `ai-prompts/workflows-information-architecture.md`, requested at `C:\GitHub\augx\augment-extensions\ai-prompts\workflows-information-architecture.md`. Treat that prompt as a separate authoring artifact. Do not rewrite it, replace it with module documentation, or include it as a module deliverable.

# Repository Inspection and Work Preservation

Before editing:

1. Read the root `AGENTS.md` and any more specific instructions for files you may change, including `cli/AGENTS.md`.
2. Check linked modules and consult the relevant guidance, including `workflows/prompt-engineering`, `workflows/openspec`, and `workflows/beads` where applicable.
3. Inspect Git status and the staged, unstaged, and untracked changes that could overlap your work. This checkout may contain unrelated in-progress changes. Preserve them, including edits to shared catalogs, coordination data, verifier scripts, and Beads exports. Do not overwrite, revert, stage, or claim ownership of unrelated work.
4. Check `.augment/coordination.json`, current Beads tasks, and active OpenSpec changes for related work. Use the installed native `bd` CLI for task tracking as repository instructions require. Never hand-edit `.beads/issues.jsonl` or duplicate an existing task or change.
5. Inspect current workflow modules and their tests, such as experimentation, documentation, or interaction-design modules if present. Derive the actual file layout and metadata conventions from the current checkout.
6. Inspect module validation, catalog generation, `augx gui` discovery and browsing, GUI tests, package contents, and `scripts/verify-gui-package.cjs`. Verify current behavior from source rather than relying on old reports.

Keep the implementation narrowly scoped. Follow repository conventions, reuse existing validation and test helpers, and avoid unrelated refactoring or new dependencies.

# Information Architecture Guidance

Author practical, sequential guidance for teams preparing the structure of a product or service before substantial screen design and implementation. Include appropriate rules and examples for the following work:

1. **Frame the problem.** Identify intended outcomes, relevant user groups, their tasks and information needs, project constraints, existing research, decision owners, and unresolved questions. Distinguish verified evidence from assumptions.
2. **Inventory the content.** Explain how to record relevant content, page types, labels, owners, status, relationships, duplication, and lifecycle information. Tailor the inventory to the project instead of requiring fields that do not help its decisions.
3. **Model concepts and labels.** Guide teams in identifying domain concepts, categories, taxonomies, synonyms, ambiguous terms, and language needs. Prefer terminology people can understand. Do not assume the organization’s internal structure is the right navigation structure.
4. **Propose the structure.** Show how to document hierarchy, groupings, navigation levels, relationships, routes or identifiers when relevant, and the placement of important content. Make clear how the proposed structure supports the identified tasks.
5. **Compare alternatives and record decisions.** Capture rationale, tradeoffs, assumptions, owner decisions, risks, and unresolved questions. Do not present a tentative structure as approved.
6. **Validate before significant UI work.** Explain how to choose appropriate methods for the question and stage. Methods may include open or closed card sorting for grouping and terminology, tree testing for findability in a hierarchy, and task-based first-click or navigation walkthroughs. Define task prompts and observable measures before interpreting results. Recruit representative participants when feasible, protect their privacy, and state limits when evidence is small, synthetic, or unavailable. Do not invent participant findings or universal success thresholds.
7. **Prepare the handoff and maintenance plan.** Describe the useful artifacts to hand to design and development, such as a content inventory, taxonomy, sitemap or tree, navigation model, term definitions, task-to-content mapping, decision record, validation findings, and open questions. Explain when the structure should be revisited as content, user needs, or product scope changes.

Keep the boundary between information architecture and adjacent disciplines clear. The module may explain handoffs to interaction design, visual design, content design, and implementation, but must not duplicate their full guidance or prescribe finished screens. Address accessibility and inclusive terminology where they affect structure, labels, and findability without claiming that an information architecture alone proves an interface is accessible.

Keep the module operational and appropriately bounded. State that it is static guidance, not a research service or a guarantee of usability. Require local owners to make decisions where authority, evidence, policy, or product context is missing.

# Module Deliverables and Metadata

Create a coherent module tree based on repository conventions. Include, at minimum, a useful `README.md`, `module.json`, an indexed set of focused rules under `rules/`, and an examples guide with at least one clearly synthetic example or reusable artifact. Add templates or additional guidance only when they help teams apply the workflow.

The README must explain the module’s purpose, scope, boundaries, workflow, contents, usage, and relationship to adjacent modules. Provide valid Augx discovery and linking examples. Do not imply that linking the module runs research or changes a consuming product.

In `module.json`:

- Use the repository’s established workflow schema and module naming conventions for `workflows/information-architecture`.
- Describe its purpose accurately and add specific search tags. Avoid broad tags that could cause unrelated modules to match.
- Declare every module file in `files`.
- Declare the appropriate readable Markdown guidance and examples in `guiAssets`. Every GUI asset must also appear in `files`; keep paths contained within the module and exclude `module.json` from browsable guidance.
- Calculate `augment.characterCount` with the repository’s canonical counting and validation method. Do not estimate or copy a neighboring module’s count.

Make examples internally consistent, fabricated where they contain project data, and clearly labeled as illustrative. Do not present example research outcomes as evidence about real users.

# Augx GUI, Catalog, and Package Integration

Verify how the current manifest-driven system discovers, searches, selects, browses, links, and unlinks modules. Ensure the new manifest and declared assets work through those existing paths.

Update the maintained module indexes and generated catalogs that the current repository requires, such as `modules.md`, relevant README module counts, and `cli/MODULES.md`. Use the canonical catalog generator and check command rather than hand-authoring generated output. Inspect current dirty content first and preserve unrelated entries.

Update explicit module inventories and fixtures in `scripts/verify-gui-package.cjs` or other package verification code when required by its existing design. Add or extend focused integration tests following neighboring module tests. Do not add production GUI code merely to list this module.

# Tests and Verification

Use the repository’s current package manager and test conventions, discovered from its configuration. Map each acceptance criterion below to at least one meaningful check. Run focused checks first, then the relevant broader package or GUI checks.

Cover applicable positive, negative, boundary, and regression behavior:

- Confirm the manifest validates, the module is discoverable by its canonical ID, and relevant search terms find it.
- Confirm tags and description do not make unrelated modules match overly broad queries.
- Confirm all declared module files exist, all GUI assets are listed in `files`, paths are contained and readable, and `module.json` is not exposed as guidance.
- Exercise generic GUI module details, asset browsing, and link/unlink behavior using the repository’s established tests or fixtures. Use a disposable project configuration where state changes are tested.
- Confirm catalogs contain the module and the catalog consistency check passes.
- Confirm packaged-consumer verification includes the module and its browsable assets, and that a consumer can discover and access them.
- Add regression coverage for any discovered issue in generic module discovery, GUI behavior, or package verification. Do not weaken or remove valid tests to obtain a pass.

Run the applicable targeted tests, module validation, catalog consistency check, build or type checks, and GUI package verifier. Select exact commands from current repository scripts and report the commands actually run. If the interactive terminal is available, launch `augx gui` and verify the module can be found and browsed. Report manual TTY evidence separately from scripted tests and packaged-consumer results.

Do not claim that a check passed unless it ran and passed. For skipped or unavailable checks, state why and what remains unverified. Do not claim that static tests prove the IA is usable by a real product’s users.

# Acceptance Criteria

The implementation is complete when:

1. `workflows/information-architecture` exists as a complete, project-agnostic workflow module with coherent README, rules, manifest, and useful synthetic example or artifact.
2. The guidance covers framing, inventory, taxonomy and labels, proposed structure, decision records, suitable pre-UI validation, and handoff or maintenance. It distinguishes evidence from assumptions and states its limits.
3. The manifest passes repository validation, declares the full module tree, exposes only intended contained guidance through `guiAssets`, and has an accurate canonical character count.
4. The existing `augx gui` can discover and browse the module through generic behavior, and relevant tests cover the applicable browse and link lifecycle.
5. Maintained catalogs and the installed-consumer verifier reflect the new module without losing unrelated in-progress changes.
6. Relevant focused tests and package checks pass, or any failures and unverified behavior are clearly reported with evidence.

# Final Report

Finish with a concise report containing:

- Outcome and whether each acceptance criterion is complete.
- Files changed and the purpose of each change.
- Key design choices and the boundaries of the module.
- Tests added or updated, including positive, negative, edge, and regression coverage.
- Commands run and their pass or fail status.
- Separate status for scripted GUI tests, package verification, and manual TTY use.
- Remaining risks, skipped checks, and unverified behavior.

If a genuine remaining risk or out-of-scope item needs follow-up, provide a separate actionable prompt for that specific item. Post-process each such prompt with the [prompt refinement template](https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md), using its user-prompt insertion point, and include the processed prompt in the report. Do not invent follow-up work.

# No Em-Dash Rule

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.