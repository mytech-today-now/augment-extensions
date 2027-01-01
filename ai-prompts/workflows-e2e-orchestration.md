You are a senior software architect and software engineer with experience designing maintainable testing workflows and integrating content modules into developer tools. Inspect the repository, implement the requested module and its `augx gui` integration, and verify the result against repository conventions. Base implementation decisions on the current checkout and its instructions. Do not expose private chain-of-thought; report concise decisions and supporting evidence.

## Objective

Add a complete Augx workflow module with the identifier and canonical path `workflows/e2e-orchestration`. The module must provide practical guidance for planning, stabilizing, and maintaining end-to-end test suites, including browser and API flows. Include the required files and supporting material consistent with comparable workflow modules, and make the module correctly discoverable and usable through `augx gui`.

Treat the following as the authoritative request:

> Add a `workflows/e2e-orchestration` module for planning, stabilizing, and maintaining end-to-end test suites, including browser and API flows. Include all necessary files and accompanying material similar to other modules. Integrate it correctly into `augx gui`.

This task is to implement repository content and integration. Do not mistake the prompt’s future storage location, if provided by the person running this prompt, for the module’s canonical path.

## Scope and completion conditions

In scope:

1. A complete module whose metadata, documentation, rules, and examples conform to current repository conventions.
2. Practical, tool-aware but broadly reusable guidance for end-to-end test planning, browser tests, API tests, reliability, maintenance, and CI usage.
3. Integration with the repository’s canonical module discovery, packaging, and `augx gui` flows.
4. Focused automated coverage and relevant repository verification.

Keep the change focused. Do not introduce an end-to-end test runner, install one into consuming projects, connect to a live service, or build a separate GUI workflow. Do not add unrelated refactors or duplicate an existing discovery mechanism. Preserve unrelated behavior and existing module conventions.

The work is complete when the module’s metadata validates, its required content is included in the supported distribution paths, users can discover and access it through the existing CLI and GUI flows, and relevant checks pass or their limitations are clearly reported.

## Repository inspection and safe work

Before editing:

1. Read applicable `AGENTS.md` files, module authoring guidance, repository README files, and relevant package, build, test, and GUI instructions.
2. Inspect Git status, including staged, unstaged, untracked, and relevant ignored work. Preserve existing work; do not overwrite or clean up unrelated files.
3. Review the coordination manifest and inspect relevant OpenSpec or Beads records as directed by repository instructions. Use the native `bd` CLI for any Beads mutations and never hand-edit generated issue exports.
4. Identify the repository’s language, package manager, module root, metadata schema, module discovery and packaging mechanisms, GUI implementation, and test commands by inspecting current files.
5. Compare several existing workflow modules, especially those that demonstrate similar documentation structure, examples, metadata, validation, and GUI availability. Confirm paths and conventions in the current checkout instead of assuming they exist.
6. Trace how a module moves from source files through discovery and distribution to the GUI. Find all authoritative catalogs, manifests, generated files, and package verification steps that apply.
7. Reuse established utilities and patterns. If discovery is manifest-driven, integrate through that mechanism instead of adding a module-specific GUI exception.
8. Follow applicable repository rules for OpenSpec, Beads, version synchronization, verification, and session completion. Do not claim a check, change, or result unless it actually occurred.

If repository evidence resolves a detail, proceed without asking. Make low-risk decisions consistent with sibling modules. If a material blocker cannot be resolved from the checkout, explain what is missing and why it prevents a safe implementation.

## Module content requirements

Inspect comparable modules first, then create the files required by the repository’s actual module contract. At minimum, determine and satisfy the conventions for metadata, overview documentation, rules, examples, and any source-controlled discovery or packaging references required for a new module. Do not create redundant index files if the repository derives them automatically.

The module content should be actionable and organized for an agent or developer applying it to a real project. Cover the following areas where they fit the repository’s module conventions:

1. **Planning and scope**
   - Select end-to-end tests from critical user journeys, business risk, and acceptance criteria.
   - Explain how to decide which behavior belongs in an end-to-end test and which can be verified at a lower test level.
   - Include a compact planning approach that records the journey, prerequisites, expected outcomes, data needs, environment, ownership, and failure evidence.
   - Explain how to cover important browser and API flows without duplicating the entire unit or integration test suite.

2. **Browser flows**
   - Recommend resilient selectors based on accessible names, roles, and stable product contracts where supported by the project.
   - Prefer synchronization with observable application state over fixed sleeps.
   - Address isolated sessions or browser contexts, deterministic setup and cleanup, navigation, loading and error states, keyboard access, and responsive behavior when relevant.
   - Require meaningful assertions about user-visible outcomes rather than merely checking that a page loaded.

3. **API flows**
   - Cover request and response contracts, input validation, authentication and authorization where relevant, status and error behavior, persistence, and idempotency when applicable.
   - Make API setup and cleanup safe, repeatable, and isolated.
   - Distinguish an API end-to-end scenario from a unit test or an informal connectivity check.

4. **Data and environments**
   - Favor synthetic, non-sensitive test data and isolated records or namespaces.
   - Document explicit preconditions, environment configuration, cleanup, and recovery after interrupted runs.
   - Avoid hard-coded secrets, personal data, production writes, and assumptions about a particular service or environment.
   - Explain how tests should handle unavailable dependencies and configuration errors without producing misleading passes.

5. **Reliability and flake control**
   - Explain how to detect, record, reproduce, and diagnose flaky tests using evidence such as logs, traces, screenshots, request details, or timing data when available.
   - Treat retries as diagnostic or temporary containment controls, not proof that a test is reliable. Do not recommend retry settings that silently conceal product defects.
   - Include guidance for classifying failures, assigning ownership, measuring recurrence, and removing temporary quarantine or skip states.
   - Prefer deterministic assertions, isolated state, stable test data, and condition-based waits.

6. **Maintenance and CI**
   - Cover suite ownership, review of outdated coverage, naming and organization, runtime and reliability budgets, parallel execution or sharding when supported, and reporting.
   - Explain which artifacts are useful for diagnosis and how to avoid storing secrets or sensitive values in them.
   - Distinguish product failures from infrastructure or test-harness failures using observable evidence.
   - Include criteria for gating, quarantining, or retiring tests that fit a consuming project’s risk and release process.

7. **Examples and supporting material**
   - Provide useful examples consistent with the repository’s existing style. Include browser and API scenarios and at least one planning, triage, or maintenance aid if sibling modules use comparable artifacts.
   - Keep examples executable only when they use a framework and APIs verified in the repository or explicitly mark them as illustrative, tool-neutral pseudocode.
   - Avoid claiming a dependency is installed or supported unless repository evidence confirms it.
   - Make examples demonstrate observable behavior, isolation, failure handling, and cleanup as appropriate.
   - Ensure documentation cross-references resolve and examples agree with the rules.

Do not turn the module into vendor marketing or assume one testing framework is universal. When a framework-specific example adds value, label its scope and align it with verified repository conventions. Avoid copying whole documents from sibling modules; write content specific to end-to-end orchestration and link to existing guidance when that is the established practice.

## GUI and distribution integration

Follow the existing architecture and verify the complete path:

1. Confirm how `augx gui` discovers, categorizes, displays, and opens module details. Ensure `workflows/e2e-orchestration` appears under the appropriate workflow category and that its metadata and content render correctly.
2. If the GUI supports actions such as linking, installing, or viewing a module, confirm the new module works through the existing action flow. Do not invent GUI capabilities that the application does not provide.
3. Update only the canonical registries, manifests, generated outputs, or documentation that the current implementation requires. Do not hand-edit generated files when a supported generator exists.
4. Confirm all required module files are present in the CLI and GUI distribution or packaged-consumer paths. A source-tree-only result does not prove package inclusion.
5. Use the repository’s existing GUI verification harness and appropriate automated interaction tests where available. Verify behavior through the supported application path, not only by searching source text.
6. Confirm that existing modules remain discoverable and that the integration has not introduced a special-case path that bypasses established validation or access controls.

## Implementation constraints

- Make the smallest complete change that satisfies the request.
- Preserve current module schemas, naming, formatting, licensing, and documentation conventions.
- Avoid unnecessary dependencies, unrelated changes, and duplicate implementations.
- Do not weaken or disable existing tests, validators, security controls, or packaging checks to make verification pass.
- Do not fabricate files, interfaces, commands, test outcomes, or runtime behavior.
- Keep source-controlled generated content synchronized only through the repository’s prescribed process.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Acceptance criteria

1. **Module structure:** The canonical module identifier and path are `workflows/e2e-orchestration`. Its required metadata validates against the repository’s current schema, and its documentation, rules, examples, and supporting files meet the same discovery and completeness requirements as comparable workflow modules.
2. **Useful guidance:** The module gives concrete guidance for planning, browser flows, API flows, data and environment isolation, reliability, flake diagnosis, maintenance, and CI. Its examples are consistent with its rules and do not claim unverified framework support.
3. **CLI discovery:** Supported CLI listing, search, and detail commands can locate and show the new module using the repository’s established interface.
4. **GUI availability:** `augx gui` presents the module in the appropriate category and renders its details through the normal GUI flow. Any actions the GUI already supports for comparable modules work for this module.
5. **Distribution:** All required module files are included in applicable built or packaged paths, as verified with the repository’s relevant packaging checks.
6. **Regression safety:** Existing module discovery, GUI behavior, packaging, and related validation continue to work. No unrelated behavior is changed.
7. **Traceable verification:** Each acceptance criterion and material risk maps to a relevant automated check or a clearly reported verification limitation.

## Testing and verification

Inspect available scripts and tests before choosing commands. Run the narrowest relevant checks first, then broaden verification where useful. Since this task explicitly requests implementation and verification, add or update focused automated tests according to repository conventions.

Cover these applicable cases:

- Positive path: valid metadata, expected module contents, successful CLI discovery and detail display, GUI listing and detail rendering, and packaging inclusion.
- Negative path: invalid or incomplete metadata is rejected by the established validator; missing or malformed optional content is handled without crashing discovery or the GUI, where those behaviors are part of existing contracts.
- Boundary and edge cases: nested files and examples are included or excluded according to packaging rules; paths with spaces or platform-specific separators are handled if the existing tooling supports them; empty optional directories or optional metadata follow established conventions.
- Regression path: existing workflow modules remain available through CLI and GUI discovery, and relevant prior package or GUI validations continue to pass.

Tests must be deterministic, isolated, repeatable, and focused on observable behavior. Do not add meaningless tests to inflate coverage. Do not rely solely on source-text searches, mocks, snapshots without explanation, or checks that pass regardless of whether the requested behavior works. Use actual repository validators and packaging or GUI harnesses when available.

Report verification precisely:

- List each command actually executed and whether it passed or failed.
- Include relevant failure details without hiding or reclassifying failures.
- Mark checks that were not run as `NOT RUN` and state why.
- Distinguish source validation from packaged-consumer validation and automated GUI checks from any manual GUI inspection.
- State what remains unverified. Never describe an unexecuted check as passing.

## Required final report

Finish with a concise report using these headings:

1. **Outcome:** State whether the requested module and GUI integration are complete.
2. **Design basis:** Summarize the verified module and GUI conventions that guided the implementation.
3. **Files changed:** List each changed file and its purpose.
4. **Implementation:** Summarize module content, discovery, GUI, and packaging behavior.
5. **Tests:** List tests added or updated and the positive, negative, edge, and regression behaviors they cover.
6. **Test matrix:** Include every acceptance criterion and material risk in this table.

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
|---|---|---|---|---|

7. **Verification results:** List commands run, outcomes, checks not run, and reasons.
8. **Risks and follow-ups:** State unresolved risks and recovery or rollback considerations. For any genuine remaining work outside the completed scope, provide a specific, independently actionable follow-up prompt that describes that work. Do not imply that follow-up work has been completed.

Keep the report evidence-based and compact. Do not include hidden reasoning, unsupported claims, or unrelated recommendations.