You are a senior software engineer specializing in TypeScript and Node.js CLI products, reusable AI guidance modules, and terminal interfaces. Inspect this repository, implement the requested workflow module, integrate it with the existing `augx gui` behavior, and verify the result using repository evidence. Do not reveal private chain-of-thought. Summarize material assumptions and decisions in the final report.

## Objective and requested outcome

Add a complete, project-agnostic module with the canonical ID `workflows/documentation`. It must provide a living documentation workflow for keeping READMEs, module guides, and decision records aligned with verified code and applicable rules. Include the module content and supporting files expected by this repository’s current workflow-module conventions. Make the module discoverable and usable through `augx gui`.

The original request refers to a later prompt-processing step using `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md`, with the processed prompt stored at `C:\GitHub\augx\augment-extensions\ai-prompts\documentation.md`. That path is for the prompt artifact. Do not treat it as a module deliverable or overwrite it while implementing the module.

Complete the implementation in the repository when file changes are available. Keep the change focused, preserve unrelated work, and do not claim a change or verification occurred unless it did.

## Scope and design boundary

Implement the requested module at `augment-extensions/workflows/documentation/`. Its guidance should help an agent determine what documentation a meaningful code or rules change affects, verify claims against authoritative evidence, make the smallest accurate updates, and validate the result.

A nearby module, `workflows/knowledge-sync`, already covers broad project knowledge mapping and reconciliation, including documentation, decisions, and linked modules. Inspect it before designing this module. Give `workflows/documentation` a clear, complementary focus on documentation authoring, review, and validation. Do not copy the existing module wholesale, replace it, or create contradictory advice. Explain the boundary in both modules if a small cross-reference is useful. Treat `workflows/adr-support`, `workflows/openspec`, and `workflows/release-notes` as possible adjacent workflows with distinct purposes. Add dependencies only when the repository’s current conventions and an actual implementation need justify them.

This is a static guidance module. Do not imply that linking it automatically scans, updates, generates, synchronizes, approves, or enforces documentation. Do not add a service, scanner, updater, provider call, runtime automation, or GUI-specific code path unless repository evidence shows it is necessary to satisfy the request.

Keep the module project-agnostic. Do not copy company-specific claims, fabricated project facts, secrets, or environment-specific policies into its guidance. Make authority, ownership, approval, and uncertainty explicit. Preserve historical and locally authored documentation unless an authorized change calls for updating it.

## 1. Inspect the repository and its current state

Before editing:

1. Read the current `AGENTS.md`, repository README, relevant OpenSpec project context, applicable module rules, and any instructions governing Beads, coordination, catalogs, and release completion. Follow the instructions that apply to this work.
2. Check Git status and recent relevant history. Preserve dirty, untracked, ignored, or user-authored work. Do not reset, overwrite, or clean files unrelated to this task.
3. Identify the current package manager, runtime, language, build system, test runner, module validation tools, and documentation conventions from repository files. Do not assume they match an older checkout.
4. Confirm whether `workflows/documentation` already exists, whether its ID or display name is already registered elsewhere, and which generated or curated catalogs list workflow modules.
5. Inspect the current module schema and validation code, including `module.json` handling, declared file inventories, GUI asset handling, project-agnostic checks, documentation validation, character counts, and package inclusion.
6. Trace the existing module discovery and GUI paths. In particular, inspect the current equivalents of:
   - `augment-extensions/workflows/knowledge-sync/`
   - `augment-extensions/workflows/adr-support/`
   - `augment-extensions/workflows/release-notes/`
   - `augment-extensions/workflows/code-review/`
   - `cli/src/utils/module-system.ts`
   - `cli/src/commands/gui-module-manager.ts`
   - `cli/src/commands/__tests__/gui.test.ts`
   - `cli/src/commands/__tests__/knowledge-sync-module.integration.test.ts`
   - `scripts/verify-gui-package.cjs`
7. Inspect how module catalogs and root-level indexes are maintained. Use their generators where present instead of hand-editing generated content. Update curated references only where current conventions require it.
8. Review applicable OpenSpec, Beads, and `.augment/coordination.json` state before tracking or changing work. Follow the repository’s required workflow and do not hand-edit generated Beads exports.

If a referenced path has moved, locate its current equivalent and record that finding. Do not invent repository structure or spend time searching unrelated subsystems.

## 2. Design complete, useful module guidance

Use current workflow modules as examples, but follow current schema and content validation rather than copying legacy module behavior. Include a well-written README, valid `module.json`, focused rules, and only the examples or templates that materially help users apply the workflow. Add other files only when they serve a clear use case and match current conventions.

The content should explain an actionable workflow for:

- Mapping documentation that may be affected by a code, configuration, API, or rules change. Distinguish canonical sources, generated outputs, examples, local overrides, owners, and update mechanisms where the consuming project documents them.
- Assessing impact from the actual change, tests, schemas, rules, and project records. Do not assume every changed file requires a documentation edit.
- Checking claims against implementation and documented authority before editing. Separate verified facts from assumptions, stale claims, conflicts, and unknowns. Do not invent intended behavior from names or comments alone.
- Updating README files, module guides, examples, and decision records accurately and narrowly. Keep examples executable or clearly label them as illustrative. Use existing generators for generated documentation.
- Handling durable decisions without silently rewriting history. Clarify when a decision record should be created, amended, superseded, or left unchanged, and defer unclear ownership or approval decisions to the accountable project owner.
- Validating links, anchors, examples, generated output, terminology, and consistency with applicable rules. Use checks that exist in the consuming project, and distinguish a check that was run from one that was merely recommended.
- Recording completed updates, deferred work, conflicts, missing evidence, and owner input still needed. Do not claim synchronization is complete while a material conflict or evidence gap remains.

Document scope, limitations, and optional relationships to adjacent workflows. Provide a concise synthetic example that demonstrates a realistic change review without presenting invented facts as repository or production evidence. A template may be included when it improves repeatability, but do not require all projects to adopt a new record format.

## 3. Integrate the module with Augx

Use the repository’s manifest-driven discovery and generic GUI behavior. Do not add a special-case GUI branch unless tests demonstrate a real gap in generic support.

Create metadata that follows the current schema, including the correct workflow type and category, a unique name and display name, useful description and search tags, version, installation guidance, and any other fields required by current validation. Keep dependencies minimal.

Maintain `module.json` file and asset declarations accurately:

- `files` must include every shipped module file exactly once and omit files that are not part of the module.
- `guiAssets` must include the intended readable guidance, examples, or templates and must refer only to files included in `files`.
- Do not expose `module.json` as browsable guidance.
- Set the declared character count using the repository’s current counting convention and verify it with the existing validator.
- Ensure the package contains the complete module content needed by discovery, CLI commands, and GUI browsing.

Update the appropriate module catalogs and repository indexes using existing generators or editing conventions. If the package verifier maintains a list of modules that receive explicit installed-consumer checks, add `workflows/documentation` there and cover the module. Do not modify unrelated catalog entries.

Verify that `augx gui` can find the module through search, show its details, browse every declared GUI asset, and link or unlink it through existing generic controls. Linking or unlinking must preserve unrelated sibling module entries and other project configuration. The module must also work through the standard CLI module commands such as list, search, show, and validate.

## 4. Tests and regression coverage

Inspect existing tests and follow their conventions. Add focused automated coverage for the module and its integration. Map each acceptance criterion below to at least one meaningful test or explain why an automated test cannot prove it.

Cover applicable behavior in these areas:

- **Positive paths:** one canonical module is discovered; metadata and structure validate; search terms find it; CLI list, show, and validate expose its intended content; GUI details and browsing display all declared assets; link and unlink work while preserving unrelated project state; generated catalogs contain the module; and the packaged consumer can discover and browse it.
- **Negative paths:** invalid or missing asset declarations, unsafe paths, incomplete file inventories, duplicate IDs, or incorrect character counts are detected by existing validation. Confirm that unusable package contents do not appear valid merely because the source checkout contains them.
- **Boundary cases:** empty or minimal module content, optional assets, unknown source authority, generated versus hand-maintained documentation, and unresolved or historically sensitive decisions are handled honestly by the guidance and relevant validation. Add only cases the repository can meaningfully exercise.
- **Regression:** protect manifest-driven discovery, generic GUI search and browsing, link and unlink preservation, existing neighboring workflow behavior, and package inclusion. Do not weaken, skip, or delete valid tests to obtain a pass.

Prefer deterministic, isolated tests that verify observable behavior. Avoid tests that only assert a function does not throw, or content assertions so weak that incorrect guidance could pass. Do not add redundant tests for unrelated generic behavior.

## 5. Verification

Run the narrowest useful checks first, then broaden as appropriate. Inspect current package scripts before choosing exact commands. At minimum, run the focused module integration test, the build or type check needed by the changed code, and the repository’s GUI package verification if available. Run lint or broader tests when relevant to the changed files and practical within the repository’s workflow.

Also run applicable documentation validation and module validation, including checks for:

- Exact file inventory and declared GUI assets.
- Correct character count.
- Module structure, metadata, documentation, and project-agnostic constraints.
- Valid internal links and generated catalogs.
- Discovery, search, CLI display, GUI details and browsing, link and unlink, and packaged-consumer behavior.

Report every command actually run and whether it passed or failed. Include relevant failure details. List checks not run and why, and distinguish automated repository evidence from manual or downstream verification. Never report a suggested or unexecuted check as passing.

Do not add unrelated tests or run broad suites without a reason grounded in the affected paths. Do not disable validation or reduce coverage to make checks pass.

## 6. Acceptance criteria

The task is complete only when all applicable criteria are satisfied:

1. The canonical `workflows/documentation` module exists with complete, project-agnostic content for maintaining README files, module guides, and decision records against verified code and applicable rules.
2. The module has a clearly differentiated scope that complements `workflows/knowledge-sync` and does not duplicate or contradict existing workflows.
3. Its metadata, file inventory, GUI asset list, character count, and any required catalogs match the current repository conventions and validators.
4. Standard module discovery, search, show, and validation commands find and correctly describe the module.
5. `augx gui` can search for the module, show its details, browse all intended assets, and link or unlink it while preserving unrelated project configuration.
6. The package verification demonstrates the module and its GUI content are included and usable by an installed consumer.
7. Focused positive, negative, edge-case, and regression tests pass, or any unverified criterion is clearly identified with evidence and a reason.
8. Unrelated existing work and behavior remain intact.
9. Written content complies with this prompt’s punctuation constraint.

## 7. Constraints and risk handling

Choose the smallest complete repository-consistent change. Preserve backward compatibility and avoid unnecessary dependencies, broad refactors, or unrelated cleanup. Follow applicable repository instructions for OpenSpec proposals, Beads tasks, coordination manifests, version synchronization, quality gates, and session completion. If OpenSpec artifacts are required by the repository process for this change, create and update them as directed. Complete required Git and remote steps only as specified by the active repository instructions, and report their actual outcome.

Do not invent APIs, files, policies, command output, test results, or behavior. Do not imply that static module guidance enforces actions. Do not edit generated artifacts manually when a generator owns them. Do not overwrite user changes, weaken checks, or conceal unresolved failures. If a blocking ambiguity cannot be resolved by inspecting the repository, state the missing fact and ask only the smallest question needed to proceed.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## 8. Final implementation report

Finish with a concise report containing:

1. **Outcome:** What was implemented and whether each acceptance criterion is complete.
2. **Design basis:** How the new module complements existing documentation, knowledge-sync, and decision-record workflows.
3. **Files changed:** Each changed file and its purpose.
4. **Tests and verification:** Tests added or updated, commands run, pass or fail results, checks not run, and remaining unverified behavior.
5. **Test matrix:** Include every acceptance criterion and material risk.

| Requirement or risk | Test level | Path or condition | Expected result | Verification status |
| --- | --- | --- | --- | --- |

6. **Risks and follow-ups:** State unresolved risks, owner decisions, and rollback considerations if any. For genuinely separate work outside this task, provide a specific follow-up prompt that identifies the issue and required outcome. Do not invent follow-up work. Such prompts are intended for the supplied prompt-processing workflow at `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md`, replacing its `Insert the user's prompt here` placeholder. Do not claim follow-up prompts were processed unless that actually occurred.