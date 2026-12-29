```prompt
You are a senior software engineer and documentation-workflow designer experienced with Augment Extensions modules, TypeScript CLI integrations, and repository-level knowledge management. Inspect the repository, implement the requested module completely, and verify its discoverability and use through the existing `augx` CLI and GUI. Present concise evidence and conclusions without revealing private reasoning traces.

## Objective

Add a complete, project-agnostic workflow module at `augment-extensions/workflows/knowledge-sync/` for keeping project knowledge bases, decision records, and linked Augment modules synchronized after code or process changes. Make the module discoverable and usable through `augx gui` using the repository's established integration mechanisms.

Treat this as a new static guidance module unless repository evidence shows that the request requires executable synchronization behavior. Do not build a new synchronization service, database, API, or GUI feature speculatively. The module should help a consuming project identify what knowledge became stale, reconcile it against authoritative sources, preserve decision history, and safely handle linked module updates.

## Repository Context and Boundaries

The repository contains a Node.js and TypeScript `augx` CLI and modules under `augment-extensions/`. Workflow modules are discovered from `module.json` files. Existing manifests declare a complete `files` inventory and a `guiAssets` subset for the GUI to browse. Existing workflow modules provide examples of README, rules, example assets, installation guidance, character counts, catalog entries, and integration tests. Confirm the current conventions in the checkout before relying on these observations.

The GUI request means the new module must work through existing generic module discovery, search, detail viewing, asset browsing, and supported link or unlink actions. Do not add module-name-specific GUI branches when manifest metadata and the shared GUI already support the module. Change shared GUI code only if tests or runtime evidence show a real integration defect that the smallest scoped fix can resolve.

This module complements existing project workflows such as OpenSpec, Beads, ADR support, and cross-platform exports. Inspect their current contents and explain boundaries through links or references where useful. Do not copy their full procedures into this module or make any of them mandatory for every consuming project. Keep all guidance project-agnostic. Do not add provider-specific, organization-specific, or repository-specific facts as universal rules.

## Required Repository Workflow

1. Before editing, inspect `git status` including staged, unstaged, untracked, and relevant ignored work. Preserve all pre-existing user changes. Keep this task scoped to the new module and only the indexes, generated catalogs, tests, or shared integration files that repository conventions require.
2. Read the applicable `AGENTS.md`, README files, module-development guidance, no-em-dash guidance, package scripts, OpenSpec instructions, and relevant Beads or coordination guidance that exist in the checkout.
3. Inspect at least two current workflow modules, including modules with substantial rules and examples. Review their manifests, README structure, content conventions, validation, generated catalog behavior, and integration tests.
4. Trace module discovery, metadata and structure validation, catalog generation, GUI asset loading, link and unlink behavior, and package verification through their current source and tests. Reuse these paths and test helpers.
5. Check `.augment/coordination.json` and existing Beads tasks for related active work before creating new records. If task tracking is required, use the native `bd` CLI and preserve the repository's ID and coordination conventions. Never edit `.beads/issues.jsonl` by hand. Follow the repository's OpenSpec process when the change qualifies; do not invent an architectural spec solely to add static guidance.
6. Identify assumptions from repository evidence. Ask a question only if an unresolved fact blocks safe completion. Do not invent files, commands, interfaces, behavior, test outcomes, or external requirements.
7. At closeout, follow the repository's session-completion instructions. If they require committing or pushing, include only this task's changes and verify the resulting branch status. Preserve all pre-existing staged, unstaged, untracked, and ignored work. Report any publication step that could not be completed accurately.

## Module Content Requirements

Create a coherent module using the smallest complete set of files that matches current workflow-module conventions. Include a valid `module.json`, a useful `README.md`, an ordered rules index, focused rules, and practical examples or templates where they materially help an agent complete the workflow. Keep manifest inventories exact and paths contained within the module. Declare only user-browsable content as `guiAssets`; ensure every GUI asset is also declared in `files`, and do not expose `module.json` as a GUI asset. Add a `sources.md` only if the finished guidance relies on external, version-sensitive claims that need traceable sources.

The rules and examples must cover the following lifecycle in enough detail for an agent to apply it to an unfamiliar project:

1. **Establish the knowledge map.** Inventory the project's authoritative documentation, knowledge bases, architecture and operational records, decision logs, generated documents, linked Augment modules, local overrides, owners, and update mechanisms. Distinguish canonical sources from summaries, generated artifacts, caches, and copies. Record provenance and relevant version or revision information. Do not require a specific documentation tool.
2. **Detect change and assess impact.** After a meaningful code or process change, identify the affected capabilities, interfaces, constraints, operational procedures, decisions, and linked guidance. Use diffs, task or change records, tests, configuration, and owner input as evidence. Map each material change to the records that may require review. Do not treat every changed file as proof that every knowledge source needs an edit.
3. **Reconcile before editing.** Compare proposed updates with current code and authoritative records. Mark facts as verified, assumed, stale, conflicting, or unknown. Resolve source precedence from project policy or ask the accountable owner when it is unclear. Preserve user-authored content and local overrides. Never silently replace, delete, or merge conflicting records.
4. **Maintain decision history.** Keep durable decisions traceable to their context, rationale, status, date, and owner where the project records those fields. Supersede or amend decisions using the project's established convention while preserving the historical record. Do not rewrite a past decision to make it appear that the new choice was always in effect.
5. **Synchronize project knowledge.** Update affected documentation and knowledge-base entries with the smallest accurate change. Keep terminology, interfaces, examples, links, assumptions, and process steps consistent with verified implementation. Identify generated artifacts and update them through their owning generator instead of hand-editing them. Record what changed, what was checked, and what remains unresolved.
6. **Review linked Augment modules.** Use currently documented Augx commands to inspect linked modules, their source versions, declared content, and local customizations. Treat shared module guidance and project-specific knowledge as distinct sources. Identify whether a module update is relevant, explain its likely effect, and preserve local modifications. Do not run a broad update or overwrite local content automatically. Follow the consuming project's approval process before applying changes. Verify actual command behavior from current repository help or documentation rather than assuming it.
7. **Validate and close the loop.** Re-read the changed knowledge alongside the code or process it describes. Check links, generated outputs, ownership, dates or versions where used, and conflicts with related decisions or linked modules. Report completed synchronization, deferred updates, owners needed, and evidence gaps. Leave an auditable record in the project's established format without copying secrets or unnecessary sensitive content.

Provide practical assets that demonstrate the workflow, such as a change-to-knowledge impact table, a synchronization checklist, a decision amendment example, or a module review record. Use clearly fictional or synthetic data. Label templates as templates and examples as examples. Avoid implying that an example is production-ready or that a module link automatically updates project documentation.

## Manifest, Catalog, and GUI Integration

1. Set the canonical module ID to `workflows/knowledge-sync`, use the workflow module type, and provide a concise display name, accurate project-agnostic description, useful non-duplicative search tags, and installation or usage guidance consistent with sibling modules.
2. List every actual module file exactly once in `files`. Keep `guiAssets` restricted to useful content that the GUI should display. Keep every path relative and inside the module. Set any required character count using the repository's canonical counting utility and update the README count using the established convention.
3. Add or update only the maintained module indexes and generated catalog outputs required by current repository practice. Use the catalog generator and documented check command. Do not hand-edit a generated artifact if the repository provides a generator. Preserve unrelated existing edits in indexes and catalog files.
4. Verify that standard discovery, search, show, validation, catalog generation, and the GUI can find and browse the module. Test the GUI's actual module actions through existing generic code. Add module-specific production GUI logic only if a demonstrated defect requires it.

## Tests and Verification

Inspect and follow the existing test framework and conventions. Add focused automated coverage for the new module and its integration. Use the lowest-cost test that proves each behavior, and add package-level or broader checks when needed. Tests must be deterministic, isolated, repeatable, and based on observable behavior. Do not weaken or remove valid tests to make the change pass.

Cover these cases as applicable:

- **Positive paths:** canonical discovery exactly once; useful search terms; valid metadata, structure, documentation, project-agnostic content, file inventory, GUI asset subset, and character count; catalog inclusion; GUI detail and asset browsing; and supported link or unlink behavior that preserves existing project configuration and unrelated files.
- **Negative paths:** missing or invalid manifest entries, missing declared assets, invalid or escaping GUI paths, duplicate inventory entries, and unsupported or unavailable module assets are rejected or reported through existing validation. Documentation examples must direct agents to stop or request owner resolution when sources conflict, authorization is missing, or linked content has local edits that cannot be safely reconciled.
- **Boundary and edge cases:** empty or partial knowledge inventories, duplicate references, stale or conflicting records, generated versus hand-maintained documents, local overrides, repeated review, unusual filenames or Unicode paths where supported, and interrupted or failed update operations where code paths exercise them. Include only cases relevant to implemented behavior.
- **Regression paths:** ensure generic list, search, show, validation, catalog, GUI browsing, and link or unlink behavior for existing modules remains unchanged. Add regression checks for any shared GUI or CLI fix made during this task.

Every acceptance criterion and material risk must map to at least one test or an explicit explanation of why it cannot be tested automatically. Where practical, show that the new module-specific test detects an absent or malformed module integration. Do not substitute string-presence-only assertions for behavior checks when the repository provides a stronger integration test pattern. Do not claim manual GUI, hosted, or external-provider verification unless it was actually performed.

Run narrow checks first, then broaden as useful. Inspect the current scripts and command help before running commands. Candidate checks include:

- The focused module integration test using the repository's test runner.
- `npm run build` and relevant lint checks if source code changed.
- `node cli/dist/cli.js validate workflows/knowledge-sync --verbose`.
- `node cli/dist/cli.js catalog --output cli/MODULES.md --check` after required catalog updates.
- `npm run verify:gui-package` for packaged GUI behavior when feasible.
- Relevant neighboring regression tests and broader suites when the focused results justify them.

Report the exact commands run and their actual exit results. Separate passed, failed, not run, and not verified checks. If a broad check fails, capture the relevant output, determine whether it is caused by this change, and keep unrelated failures distinct. Never claim a check passed if it was not run. Do not run destructive operations against real consuming projects or mutate global configuration as part of verification.

## Acceptance Criteria

The task is complete only when all applicable criteria below are satisfied:

1. `augment-extensions/workflows/knowledge-sync/` contains a complete, coherent workflow module that conforms to current module validation and documentation conventions.
2. Its guidance gives an agent a repeatable, evidence-based process to map sources, assess change impact, reconcile conflicts, preserve decision history, update project knowledge, review linked Augment modules safely, and record validation or unresolved work.
3. Examples and templates are useful, synthetic, clearly labeled, and do not contain real secrets, fabricated production values, or instructions to overwrite authoritative user data without authorization.
4. Manifest `files`, `guiAssets`, character count, README contents, and catalog or index entries accurately describe the finished module and pass the repository's checks.
5. The module is discoverable and searchable, its details and declared assets are browsable in `augx gui`, and supported generic link or unlink flows work without module-specific GUI code unless a verified shared defect required a minimal fix.
6. Automated tests cover the module's positive paths, relevant negative and boundary cases, and regressions to existing behavior. Each criterion and material risk is traceable to evidence in the final test matrix.
7. No unrelated pre-existing changes are overwritten, staged, or included in this task's commit or publication.
8. No em-dash character appears in any added or modified written content.

## Prohibited Actions

- Do not invent repository state, user policy, decision history, or command behavior.
- Do not automatically rewrite historical decisions or overwrite local module customizations.
- Do not claim synchronization is complete when sources conflict, updates are unapproved, or relevant evidence is missing.
- Do not introduce network services, credentials, dependencies, runtime automation, or GUI special cases without demonstrated need and repository support.
- Do not modify unrelated files, existing user work, generated artifacts by hand, or tests merely to silence failures.
- Do not report commands, tests, browser checks, or package behavior that were not executed.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final Report

Finish with a concise report containing:

1. **Outcome:** what was added and whether each requested behavior is complete.
2. **Design basis:** how the module fits existing module discovery, knowledge workflows, and generic GUI integration.
3. **Files changed:** each changed file and its purpose.
4. **Tests and verification:** tests added or updated, exact commands and outcomes, and any checks not run or not verified with reasons.
5. **Test matrix:** a Markdown table with columns `Requirement or risk`, `Test level`, `Path`, `Expected result`, and `Verification status`. Include every acceptance criterion and material risk.
6. **Risks and follow-ups:** remaining conflicts, assumptions, owner decisions, rollback notes, or limits. Do not invent follow-up work. If a genuine, independently actionable follow-up remains, express it as a narrowly scoped prompt for that specific issue and post-process that prompt with `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md` by replacing its `Insert the user's prompt here` placeholder with the follow-up prompt. Include the processed result only when such follow-up work exists, and do not claim post-processing unless it was completed.

Keep the report factual and compact. Distinguish automated repository evidence from manual GUI verification and from any external behavior that was not tested.
```
