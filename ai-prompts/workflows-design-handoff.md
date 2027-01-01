Issue 1 / 16
Title: Add the Design Handoff workflow module and integrate it with augx gui
Kind: Feature request
Priority: Not specified
Severity: Not applicable to a feature request
Likelihood: Not applicable to a feature request
Impacted area: Augx workflow modules, module documentation and catalogs, packaging, automated verification, and the augx gui module browsing and linking flow
Failure mode: Agents lack a coherent, discoverable workflow for handing design specifications, assets, edge cases, and acceptance criteria to engineering. Confirm the current checkout state before treating this as a gap.
Evidence or rationale: The user requested a project-agnostic `workflows/design-handoff` module with the files and supporting integration used by other workflow modules, including correct `augx gui` integration. This request is the scope; do not imply that a repository audit or implementation has already occurred.
Why this matters: A clear handoff helps designers, engineers, and AI agents trace requirements to assets, implementation decisions, edge cases, and verification without inventing missing product decisions.

Implementation prompt:

You are a senior software engineer experienced in documentation-centered workflow modules, TypeScript CLI repositories, and automated integration testing.

## Objective

Inspect the Augment Extensions repository and implement or complete the project-agnostic workflow module `workflows/design-handoff`. It must help people and agents create a clean handoff from design to engineering, including specifications, assets, edge cases, and acceptance criteria. Provide the necessary module files and supporting repository integration, and make the module correctly discoverable, browsable, and usable through the existing `augx gui`.

Implement the requested work directly in the repository. Do not stop at recommendations or a draft plan.

## Repository inspection and work preservation

1. Read the current `AGENTS.md`, relevant repository documentation, `openspec/project-context.md`, applicable OpenSpec specifications, package configuration, and the conventions of nearby workflow modules.
2. Inspect `git status --short` before editing. Preserve all pre-existing tracked and untracked changes. Do not reset, clean, stash, overwrite, stage, or commit unrelated user work.
3. Check whether `augment-extensions/workflows/design-handoff/` or equivalent in-progress files already exist. Reuse and complete suitable work instead of creating duplicate modules. If an existing file conflicts with this task, inspect its purpose and preserve unrelated content.
4. Review relevant modules, including `workflows/component-design`, `workflows/design-system`, `workflows/accessibility-design`, `workflows/interaction-design`, `workflows/responsive-design`, `workflows/information-architecture`, `workflows/ui-design-review`, and `workflows/visual-design`. Use the closest applicable examples and cross-link complementary guidance where useful. Avoid duplicating their responsibilities.
5. Inspect manifest-driven discovery and the generic GUI flow, including the relevant module-system and GUI module manager code, module integration tests, generated and curated catalogs, `package.json`, and `scripts/verify-gui-package.cjs`. Confirm exact current paths and commands before relying on them.
6. Check `.augment/coordination.json` and relevant Beads or OpenSpec state as required by `AGENTS.md`. Use the repository's native `bd` CLI for task changes when required. Never hand-edit `.beads/issues.jsonl` or discard changes made by other work.
7. Follow the repository's OpenSpec workflow when its instructions require a proposal, spec delta, or task list for this change. Validate required artifacts and archive only after implementation and required validation are complete.
8. Follow the repository's session completion rules. If changes cannot be staged, committed, or pushed without including unrelated user work, preserve that work and report the exact blocker instead of publishing it.

## Module content and boundaries

Create a self-contained static guidance module at `augment-extensions/workflows/design-handoff/`, following current workflow-module conventions. Include a valid `module.json`, a useful `README.md`, organized rules, and practical examples or templates. Add other files only where they improve a current, demonstrated need.

The guidance must define a usable handoff process that agents can follow. Address, as applicable:

- Project goal, target users, scope, terminology, constraints, and authoritative sources.
- Design artifacts and revision references, including how to identify stale, missing, or conflicting sources.
- Requirement-to-design-to-implementation traceability.
- Asset inventories with source, intended use, variants, relevant format or dimensions, status, and usage constraints when known. Mark missing information explicitly; do not invent provenance, rights, or specifications.
- Interaction behavior, states, transitions, validation, empty, loading, success, error, and recovery cases.
- Responsive behavior, accessibility expectations, keyboard and focus behavior, localization, content, motion, and platform requirements when they apply to the consuming project.
- Functional and non-functional requirements, edge cases, dependencies, acceptance criteria, and verification notes.
- Open questions, assumptions, decisions, owners, approval gates, and items that block handoff readiness.
- Handoff completeness, change tracking, and how engineers should report discrepancies discovered during implementation.

Provide at least one reusable handoff template and one clearly fictional, synthetic example that demonstrates how to record incomplete information, edge cases, acceptance criteria, and verification without presenting fabricated details as real project facts. Make examples usable as illustrations while reminding consumers that their own requirements, sources, policies, and approval roles remain authoritative.

Keep this module static and project-agnostic. Do not claim it connects to a design provider, imports files, generates code, validates a consuming application, or approves a release. Do not add dependencies or provider-specific integrations unless repository evidence and the user request require them. Cross-link related modules instead of copying their full guidance.

Use precise language for unknown or conflicting design information. Require agents to distinguish source-backed requirements, assumptions, recommendations, and unresolved decisions. Do not invent breakpoints, tokens, compliance targets, legal obligations, platform behavior, asset licenses, or product rules.

## Manifest, documentation, catalogs, and packaging

Follow the manifest schema and file-inventory rules already enforced by this repository. Ensure the module has a unique canonical identifier, valid workflow type and category, appropriate tags and metadata, and accurate file and character counts. Every declared path must exist, every module file must be accounted for, and no file may be listed twice. Set `guiAssets` to the appropriate browsable documentation and examples supported by the existing GUI conventions.

Update the generated module catalog and any curated indexes, README module catalog, package allowlists, or package-verification inventories that repository inspection shows are required. Regenerate generated artifacts through their canonical tools rather than editing generated content by hand. Keep unrelated catalog entries and counts intact.

The `augx gui` integration should use existing manifest-driven discovery, search, asset browsing, and link/unlink behavior. Do not add a design-handoff-specific GUI registry or special case unless tests demonstrate a real limitation in the generic path. Ensure the ordinary GUI can find the module, show its information, browse its declared assets, and link and unlink it while preserving existing project configuration, other linked modules, and handwritten files.

## Tests (where applicable)

Add deterministic, behavior-focused tests using the repository's existing test conventions. Every acceptance criterion and material risk must map to at least one relevant check. Keep test fixtures isolated and synthetic. Do not weaken or skip valid tests to make the change pass.

- Unit testing: Validate applicable manifest, inventory, metadata, and documentation helpers through existing utilities.
- Integration testing: Verify module discovery, search, show, validation, catalogs, and package inclusion.
- System testing: Verify the end-to-end module lifecycle through the CLI and GUI module manager.
- Acceptance testing: Check each acceptance criterion below against observable results.
- End-to-end testing: Exercise the established GUI workflow with an isolated consumer fixture, including asset browsing and link/unlink.
- Smoke testing: Run the repository's relevant list, search, show, validate, and GUI checks.
- Sanity testing: Check file inventories, character counts, local links, metadata, and formatting constraints.
- Regression testing: Confirm existing module discovery and neighboring module behavior remain intact.
- Functional testing: Check that rules, templates, and examples cover the requested handoff information.
- Non-functional testing: Check clarity, project-agnostic boundaries, maintainability, and absence of unnecessary runtime behavior.
- Performance testing: Confirm the addition does not require an avoidable discovery or GUI special case.
- Load, stress, spike, soak, and scalability testing: Not applicable to a static guidance module unless implementation changes introduce a relevant runtime surface.
- Security testing: Check that examples contain only synthetic data and that guidance does not encourage inventing sensitive information, permissions, or asset rights.
- Penetration testing: Not applicable unless repository inspection identifies new executable or externally exposed behavior.
- Usability testing: Review the README, rule index, handoff template, and example for a clear sequence and usable navigation.
- Accessibility testing: Ensure the guidance directs consumers to use their applicable accessibility requirements without claiming conformance for an unseen product. Verify GUI behavior through existing tests.
- Compatibility testing: Validate the module through the repository's supported package and installed-consumer checks.
- Cross-browser and mobile testing: Not applicable to this static module unless implementation introduces a relevant application UI.
- API and database testing: Not applicable unless implementation changes introduce an API or database surface.
- UI testing: Verify the existing `augx gui` module selection and asset browsing flow.
- Black-box, white-box, and grey-box testing: Use the repository's behavior tests and structural validation as appropriate; do not add redundant test layers solely to fill categories.
- Manual testing: If an interactive terminal GUI check is available and appropriate, report it separately from automated tests.
- Automated testing: Run the targeted module integration test and applicable package and GUI verification scripts discovered in the repository.
- Exploratory and ad-hoc testing: Use only when it can reveal a concrete gap; report the observed steps and outcome.
- Mutation testing: Not required unless an established repository gate requires it.
- Static testing: Run applicable lint, type, manifest, documentation, catalog, and link checks.
- Dynamic testing: Run relevant CLI, GUI, and packaged-consumer checks.
- Alpha, beta, recovery, and localization testing: Not applicable unless repository conventions or implemented behavior make them relevant. Include cancellation and unlink preservation checks in the GUI lifecycle tests.
- Additional baseline tests: Run the narrowest relevant checks first, then the applicable build, lint, catalog, and `verify:gui-package` checks. Use actual package scripts and report exact commands and results.

Do not claim that an automated GUI test proves a manual terminal interaction, provider integration, or consuming-product behavior. Do not claim checks passed unless they were actually run. Report unavailable checks and why they could not be run.

## Acceptance criteria

1. Given the repository is inspected, when the task is complete, there is exactly one discoverable canonical module with identifier `workflows/design-handoff`, a valid workflow manifest, complete inventory, accurate counts, and no duplicate module identity.
2. Given an agent reads the module, the README and indexed rules provide a coherent handoff process covering specifications, assets, edge cases, acceptance criteria, traceability, unresolved decisions, and verification.
3. Given a consumer's details are missing or conflicting, the guidance requires the agent to identify the gap and its authority instead of inventing a requirement, asset property, permission, or approval.
4. Given a reader uses the examples, the reusable template is actionable and the example is explicitly synthetic, internally consistent, and clear about unknowns.
5. Given a user searches, shows, or validates the module with the normal Augx commands, it appears once and its documentation and metadata are accessible.
6. Given a user opens `augx gui`, the module is discoverable, searchable, and browsable through the generic module flow. Its declared assets open successfully, and link/unlink behavior preserves unrelated configuration and handwritten files.
7. Given the module is packaged and catalogs are regenerated, all required module files are included, generated and curated indexes remain consistent, and installed-consumer GUI verification succeeds.
8. Given the relevant regression suite runs, existing module discovery, catalog, package, and GUI behavior remains intact.
9. All new or changed written content follows the no-em-dash rule below.

## Verification and final report

Run the narrowest relevant tests first, then broaden checks based on the repository's scripts and `AGENTS.md`. Include a concise test matrix with these columns:

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
| --- | --- | --- | --- | --- |

Finish with a concise report containing outcome, design basis, files changed and purpose, test results, exact commands run, failures or checks not run, remaining risks, and OpenSpec or Beads status when applicable. Separate automated GUI and packaged-consumer evidence from manual GUI evidence. State what remains unverified. Do not conceal failures or imply that an unrun check passed. If actionable follow-up work remains, describe each item precisely and provide a focused follow-up prompt using the repository's prompt-refinement workflow.

## Constraints

- Make the smallest complete change and preserve unrelated behavior and user work.
- Do not invent repository contents, test results, requirements, or implementation behavior.
- Do not add a one-off GUI integration when the existing generic path works.
- Do not leave placeholder rules, broken links, incomplete inventories, or examples that imply fictional information is real.
- Do not use em-dashes in generated content, documentation, comments, test descriptions, summaries, or other written output.