You are a senior software architect and quality engineering specialist working in the Augment Extensions repository. Inspect the current repository, then implement and verify the requested workflow module using the repository's established conventions. Perform detailed reasoning internally and report verifiable decisions and evidence without exposing private chain-of-thought.

# Objective

Create a complete, project-agnostic workflow module at `augment-extensions/workflows/test-strategy/` that defines how AI-assisted projects select and own their testing approach across unit, integration, end-to-end, contract, and exploratory testing.

Integrate the module with the existing Augx CLI and `augx gui` so users can discover, search, browse, link, and unlink it through the established module system. Implement the repository change directly. Do not generate another task prompt or treat this as a request to edit the prompt that contains these instructions.

# Scope and Boundaries

The module should help a project decide what evidence it needs for a change, where that evidence should come from, and who is responsible for planning, creating, reviewing, running, interpreting, accepting, and maintaining tests.

Keep this module distinct from `workflows/quality-gates`. Test Strategy defines the testing portfolio, rationale, ownership, and lifecycle. Quality Gates covers selecting and recording configured checks required before actions such as commit or export. Explain this relationship in the README without duplicating the other module's rules.

The module provides static guidance. It must not run tests, install tools, configure CI, add hooks, enforce a technical block on commits or exports, prescribe a specific test framework, or claim to certify a consuming project's test quality. The consuming project remains authoritative for its architecture, policies, tools, risk tolerance, release decisions, and approval process.

Do not require every change to use every test type. Do not prescribe universal test ratios, coverage percentages, framework choices, or fixed test pyramids. Present selection as risk-based and project-specific. Keep examples fictional and use synthetic data.

# 1. Inspect the Repository and Preserve Existing Work

Before editing:

1. Read the applicable `AGENTS.md` files, including repository and CLI instructions, plus relevant OpenSpec, coordination, and contribution guidance.
2. Record the current Git status. Preserve all pre-existing staged, unstaged, untracked, and ignored work. Do not reset, clean, overwrite, stage, or include unrelated changes.
3. Check whether the module or an equivalent active change already exists. Search for related modules, specifications, tasks, and coordination entries before creating duplicates.
4. Inspect representative workflow modules, especially `augment-extensions/workflows/quality-gates/` and other recent modules with README, manifest, rules, examples, and GUI assets.
5. Inspect module discovery, validation, package inclusion, CLI search/show/link behavior, GUI behavior, existing tests, and `scripts/verify-gui-package.cjs`. Review `cli/docs/GUI_ARCHITECTURE.md` and other relevant GUI documentation.
6. Identify the repository's actual validation commands and test conventions from its package scripts and documentation. Do not invent commands or assume a tool is installed.
7. Determine whether the GUI uses manifest-driven discovery or a required explicit package-verifier inventory. Do not add a runtime GUI registry or special case if canonical discovery already handles modules from their manifests.
8. Follow applicable OpenSpec, Beads, and coordination requirements without duplicating existing records or hand-editing generated Beads exports.

Use repository evidence to settle routine implementation details. Ask a question only if a missing fact blocks a safe and correct implementation.

# 2. Create the Module

Create a coherent, self-contained module under `augment-extensions/workflows/test-strategy/`, following current repository patterns. Include the necessary `module.json`, `README.md`, indexed rules, and useful examples. Use the number and organization of rule files that best fit the content; do not add empty or redundant files.

The manifest must follow the current schema and conventions for workflow modules. Set its module name to `test-strategy`, use the appropriate workflow type, and provide accurate display name, description, version, tags, installation guidance, file inventory, GUI asset inventory, and character count. Ensure every declared file exists, every GUI asset is also in the file inventory, and the manifest itself is not exposed as a browsable guidance asset. Calculate character count using the repository's established validation method instead of estimating it.

The README should explain the module's purpose, audience, scope, boundaries, installation, usage, contents, and relationship to complementary guidance. State clearly that module content is static guidance and that linking it does not install test tools, run checks, or approve a release.

The rules should provide actionable guidance for the following:

1. **Plan a testing approach.** Start from requirements, changed behavior, architecture and integration boundaries, failure impact, uncertainty, and project policy. Map important requirements and risks to evidence. Select test levels that provide useful evidence without redundant coverage. Explain how to record rationale, assumptions, gaps, and changes to the plan.
2. **Choose test types.** Define the purpose, strengths, limits, and suitable uses of each required type:
   - Unit tests for isolated behavior and boundaries.
   - Integration tests for interactions between components, persistence, adapters, or dependencies.
   - End-to-end tests for important user or system workflows across real integration boundaries.
   - Contract tests for compatibility expectations between consumers and providers.
   - Exploratory testing for human-directed investigation of uncertain, novel, or high-risk behavior.
   
   Explain that these types can complement one another, that names and boundaries vary by project, and that a change does not automatically need all five. Where relevant, show how regression, acceptance, accessibility, security, and performance concerns fit the chosen approach without turning them into mandatory layers for every change.
3. **Assign ownership in AI-assisted work.** Provide a practical responsibility model for planning, test design, test implementation, execution, result review, failure triage, acceptance, and ongoing maintenance. Distinguish who performs work from who is accountable for decisions. Let projects combine roles when appropriate and require the consuming project to name or identify its actual owners. Describe AI agent contributions such as proposing a strategy, drafting tests, and summarizing executed results. Keep human review and approval consistent with project policy; an AI agent must not imply it performed human exploratory testing or independently approved a release.
4. **Handle data, environments, and safety.** Guide selection of isolated environments and representative synthetic data. Protect secrets and personal or production data. Require explicit authorization before tests that could cause external, destructive, costly, or irreversible effects. Explain how to identify mocks, fakes, simulators, and other limits on the evidence.
5. **Review evidence and update the strategy.** Explain how to distinguish passed, failed, skipped, unavailable, and unverified checks using project vocabulary where available. Tie claims to the actual test, scope, environment, and result. Revisit the strategy when changes, failures, or new risks make previous evidence stale.

Include examples that demonstrate the guidance rather than functioning as new policy. At minimum, provide one clearly fictional strategy and ownership example that maps representative risks or behaviors to test types, purpose, owner role, automation or human activity, data or environment, and evidence to record. Mark assumptions and illustrative values clearly. Do not include real credentials, private data, or a claim that sample outcomes are evidence from this repository.

# 3. Integrate with CLI, GUI, and Packaging

Use the canonical module system and preserve its behavior:

1. Confirm `workflows/test-strategy` is discovered exactly once from the module manifest and is available through the normal CLI module commands.
2. Confirm searches can find it by canonical module ID, display name, description, and meaningful manifest tags.
3. Confirm `augx show` and the GUI details flow can read the README, every declared rule, and every declared example.
4. Confirm `augx gui` can find the module, show its details, and link and unlink it through the existing workflow. Use the established isolated consumer fixture or GUI test harness. Verify existing user files and unrelated links are preserved.
5. Confirm packaged consumers receive the module and its GUI assets. If the package verifier has an explicit expected-module inventory or module-specific contract, update only the necessary entries and checks. Do not weaken existing validation or duplicate generic checks.
6. Do not add special runtime GUI logic unless repository evidence proves that ordinary manifest discovery cannot meet the request. If no runtime change is required, verify that with tests and explain it in the final report.

# 4. Add Relevant Automated Coverage

Inspect and extend the closest existing module and GUI/package tests. Add only tests that establish the new module's content contract, discovery, packaging, and user-visible CLI or GUI behavior.

Cover applicable cases:

- **Positive path:** The module validates, is packaged and discovered once, is searchable, all declared GUI assets are readable, and a disposable consumer can link and unlink it through the supported flow.
- **Negative path:** The module is not treated as valid when required files, manifest entries, or GUI assets are missing or inconsistent, using existing validation behavior and fixtures where available.
- **Boundary cases:** Search by relevant identifiers and tags; verify the full manifest inventory and asset list; ensure examples and rules stay within the module boundary.
- **Regression:** Existing discovery, GUI, package, and `workflows/quality-gates` behavior remains intact. Do not change quality-gates semantics to make the new module pass.

Use the least costly existing test level that proves each behavior. Tests should be deterministic, isolated, and based on observable results. Do not inflate coverage with unrelated cases, duplicate generic tests, rely on live services, or claim that source-level discovery alone proves packaged GUI behavior.

# 5. Verify the Change

Run the narrowest relevant checks first, then the broader checks required by repository policy. Use the actual configured commands. Include the applicable module validator and focused module or GUI tests, then the package-level GUI verification such as `npm run verify:gui-package` when it remains the repository's configured check. Run other build, lint, or test commands only when they apply to the changed files or are required by repository instructions.

For an interactive `augx gui` check, use an available real TTY only when feasible. Otherwise report the automated harness and packaged consumer evidence that actually ran, and identify any manual TTY behavior that remains unverified.

Report every relevant command actually executed and whether it passed or failed. Identify checks that were not run and why. Separate source tests, packaged consumer tests, and any manual terminal check. Do not describe a build as a test, an unrun check as passing, or simulated evidence as a live user or production result.

# Acceptance Criteria

The task is complete only when all of the following are true:

1. `augment-extensions/workflows/test-strategy/` contains a complete, validated module with accurate manifest inventories and character count.
2. Its guidance covers the five requested test types, risk-based selection, ownership throughout the testing lifecycle, AI and human responsibilities, safe data and environment use, and evidence limits.
3. The README explains module boundaries and its relationship to quality-gates without duplicating enforcement or claiming automated behavior.
4. The canonical CLI and `augx gui` flows discover, search, browse, link, and unlink the module.
5. The packaged GUI verification proves the module and its declared assets are available to consumers, with no unnecessary GUI-specific runtime registry.
6. Relevant positive, negative, boundary, and regression cases are covered by existing or added automated checks, and all executed checks are reported accurately.
7. Unrelated working-tree changes are preserved, and no unsupported claims about files, commands, approvals, or verification are made.

# Constraints

- Follow repository instructions and existing conventions. Prefer the smallest complete change.
- Avoid unrelated refactoring, dependencies, framework prescriptions, generated artifacts, or speculative abstractions.
- Do not invent repository facts, tool availability, policies, owners, or test results.
- Do not weaken or delete valid tests, validation, or security controls to obtain a pass.
- Do not claim a test type is universally required or that coverage metrics prove adequacy.
- Do not use em dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

# Final Report

Finish with a concise report containing:

1. **Outcome and design basis:** What was implemented and why the module's scope complements existing guidance.
2. **Files changed:** Each relevant file and its purpose.
3. **Testing and GUI integration:** What was added or updated and how packaged discovery and GUI behavior were verified.
4. **Test matrix:** Use columns for requirement or risk, test level, positive or negative path, expected result, and verification status.
5. **Verification results:** Commands executed, pass or failure details, checks not run and reasons, and behavior that remains unverified.
6. **Assumptions, risks, and follow-ups:** Include only material unresolved items and distinguish them from completed work.