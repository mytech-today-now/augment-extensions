You are a senior software engineer and test automation specialist working in the Augment Extensions repository. Implement a complete, repository-consistent `workflows/visual-regression` module and integrate it with the existing `augx gui` experience. Work from repository evidence, preserve existing user changes, and verify the completed behavior.

## Objective

Add a workflow module for **visual regression testing of UI components and pages, including baseline management and review**. Include the files, guidance, examples, metadata, catalog changes, and other accompaniment expected for a workflow module in this repository. Make the module discoverable and usable through the existing `augx gui` module experience.

Complete the implementation. A plan, proposal, or standalone prompt is not a substitute for the requested module and integration.

## Repository Inspection and Work Boundaries

Before editing:

1. Read the current `AGENTS.md` and applicable repository guidance, including the relevant READMEs, OpenSpec context, Beads guidance, coding rules, and module authoring documentation.
2. Inspect `git status --short --ignored` and preserve all staged, unstaged, untracked, and ignored work that predates this task. Do not reset, clean, overwrite, or reformat unrelated files.
3. Identify the repository's current module directory layout, manifest schema, module discovery mechanism, catalogs, packaging rules, `augx gui` implementation, and applicable test and verification commands.
4. Study at least two existing workflow modules that are close in structure or purpose. Reuse their current conventions for metadata, documentation, rules, examples, and catalog registration.
5. Trace how modules are discovered, listed, searched, previewed, selected, linked, unlinked, and included in packaged GUI distributions. Find the current files and tests for these behaviors rather than relying on historical paths or assumptions.
6. Check for existing OpenSpec changes and Beads tasks related to this work. Follow repository procedures where applicable, avoid duplicate tracking, and use the native `bd` CLI for task mutations. Never hand-edit generated `.beads/issues.jsonl`.
7. Decide from the repository's OpenSpec policy whether this change needs a proposal or spec delta. Create or update the required artifacts if the policy applies. Do not archive a change until its work and required validation are complete.

Keep the change focused on this module and its integration. Do not introduce a new GUI registry, special-case module branch, framework, dependency, service, or visual testing vendor unless repository evidence shows it is necessary. Prefer manifest-driven discovery and existing abstractions. If you find a genuine discovery or GUI integration gap, explain it with evidence and make the smallest change that closes it.

## Module Content

Create `workflows/visual-regression` under the repository's canonical extension content directory. Include the files required by the current repository conventions. At minimum, provide valid module metadata, an informative README, actionable rules, and useful examples. Update catalogs or indexes only where the repository currently requires them.

The content should teach a practical, repeatable visual regression workflow for UI components and full pages. Address the following topics in terms appropriate to the tools and patterns actually found in the repository:

- Choosing representative components, pages, routes, states, and viewport sizes to capture.
- Keeping captures reproducible by controlling relevant browser, viewport, operating system, font, locale, color scheme, device scale, animation, timing, and test data differences where applicable.
- Waiting for meaningful page readiness and stable rendering instead of relying on arbitrary delays.
- Managing dynamic regions with narrow, documented masks or another existing supported technique. Explain how to avoid masking areas so broadly that real regressions are hidden.
- Comparing actual output with approved baselines, reviewing diffs, distinguishing likely rendering noise from meaningful changes, and documenting the decision.
- Creating, updating, approving, rejecting, and reverting baselines through an explicit review process. Baseline replacement must be intentional, inspectable in version control, and attributable to an expected UI change.
- Naming and organizing captures so reviewers can identify the affected page or component, state, viewport, and relevant configuration.
- Reporting failures and retaining useful comparison artifacts in local and CI workflows.
- Handling flaky captures, unavailable fonts or assets, browser differences, and expected change across environments without silently ignoring failures.
- Avoiding exposure of secrets, personal data, production content, or other sensitive information in screenshots and stored test artifacts.
- Considering keyboard focus, interactive states, responsive layouts, and accessibility-relevant visual states. Clarify that screenshot comparison does not replace functional, accessibility, or cross-browser testing.
- Defining the limits of pixel thresholds, image-diff settings, and masks so maintainers understand what a passing comparison does and does not prove.

Use the repository's existing visual testing tools, if present. If the repository does not contain a consuming UI application or an established runner, write tool-neutral module guidance or use the tool conventions already represented in comparable modules. Do not claim that a particular provider, framework, browser, application, or CI service is installed unless repository evidence confirms it. Keep examples executable when the repository's conventions and available tooling permit; otherwise label them clearly as illustrative and state their prerequisites.

The README should explain the module's purpose, intended users, how to discover or use it with Augx, the baseline review lifecycle, and relevant limitations. The rules should be sufficiently specific to guide an agent through a real visual regression task. Examples should cover useful positive and negative cases, such as an intentional reviewed baseline change and a failed unexpected visual change. Avoid duplicating large blocks of guidance across files; link to the canonical explanation where appropriate.

## `augx gui` Integration

Make the module work through the existing GUI architecture. Verify, using the actual current implementation, that:

- The module is discovered from its canonical metadata and appears in the appropriate workflow module views.
- Users can locate it through the GUI's existing browse or search behavior and inspect its module details or content.
- Users can select or link it through the existing workflow when that capability is available for comparable modules.
- The GUI package or distribution includes all required module data and does not depend on an accidental local-only path.
- Existing module behavior, ordering, search, linking, and browsing remain intact.

Do not add a GUI-only list entry or hard-coded workflow special case if ordinary manifest discovery already provides the expected behavior. If integration requires a code change, make it generic where practical and add focused regression coverage for the discovered gap. Verify the relevant package or GUI integration surface, not only a source-level mock.

## Implementation and Safety Requirements

Use repository-supported metadata fields and validation rules. Keep identifiers, names, categories, paths, and versions consistent with neighboring modules. Do not invent a manifest schema or alter unrelated module contracts.

Preserve compatibility with existing Augx CLI and GUI behavior. Avoid changing shared interfaces unless evidence shows the requested module cannot be integrated otherwise. If a shared interface change is necessary, cover existing consumers with regression checks.

Keep screenshots and example data synthetic. Do not add real user screenshots, secrets, credentials, private URLs, or production data. Do not enable an external screenshot upload, provider integration, or network dependency without existing repository support and an explicit need. Document any tool-specific assumptions and avoid overstating the protection provided by masks or thresholds.

Do not leave placeholder files, empty rules, copied boilerplate that does not fit this module, or TODOs in place of functionality. Keep documentation accurate about what the module and GUI can do. Preserve unrelated edits and generated files unless current repository instructions explicitly require their maintenance.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Validation

Run the narrowest relevant checks first, then broaden validation where useful. Use repository scripts and test conventions discovered during inspection. Since this task includes module content and GUI integration, validate both the module and its integration.

Cover applicable checks such as:

1. Module metadata parsing and schema validation.
2. Module discovery, listing, search, and content loading through the actual discovery path.
3. Catalog, packaging, or generated-index validation required by the repository.
4. Focused GUI integration tests for browsing, selection, linking, or packaging, as applicable.
5. Regression checks for existing workflow modules and generic module discovery.
6. Lint, formatting, type checks, build, or broader tests required by repository policy.
7. A real browser or GUI check only if an appropriate local application and supported automated harness exist.

Tests must be deterministic, isolated, and meaningful. They must validate observable behavior and fail if the module is not discoverable or the relevant GUI behavior is broken. Do not weaken or delete valid checks, suppress errors, or substitute mocks for a central integration path without explaining the limitation. Do not report a test, build, GUI interaction, or manual review as successful unless you actually performed it.

If a check cannot be run, record it as `NOT RUN` or `NOT VERIFIED`, explain why, and identify what remains unverified. Distinguish automated source checks, package-level checks, actual GUI or browser evidence, and any manual review.

## Acceptance Criteria

The work is complete only when all applicable criteria below are satisfied:

1. A valid `workflows/visual-regression` module exists in the canonical module location and conforms to the repository's current module schema and conventions.
2. The module contains a useful README, substantive workflow rules, and relevant examples or supporting files expected of comparable modules.
3. Its guidance covers reproducible capture, meaningful comparisons, safe and intentional baseline review, dynamic content, failure handling, artifact privacy, and the limitations of screenshot comparison.
4. The module is found through the normal Augx module discovery path and can be listed, searched, and inspected through supported CLI behavior.
5. The module is available through the existing `augx gui` workflow views and supported browse, search, selection, linking, or package behavior, with no unnecessary GUI-specific registration.
6. Focused tests demonstrate the new module behavior and protect affected existing discovery or GUI behavior.
7. Required documentation, catalogs, package data, and coordination or OpenSpec artifacts are updated according to current repository policy.
8. Validation results and remaining gaps are reported accurately. No unverified behavior is described as proven.

## Final Report

Finish with a concise report containing:

- **Outcome:** What was implemented and whether each acceptance criterion is complete.
- **Design basis:** The repository patterns and discovery or GUI behavior used. If a gap required code changes, summarize the evidence and cause.
- **Files changed:** Each task-related file and its purpose.
- **Tests and verification:** Commands actually run, their pass or fail status, and relevant results. Include unrun checks with reasons.
- **Test matrix:** Include every acceptance criterion and material risk.

| Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
|---|---|---|---|---|

- **Risks and follow-ups:** Remaining limitations, unverified GUI or browser behavior, and any genuinely out-of-scope work. For each follow-up, write a specific actionable prompt to solve the identified work. Do not invent follow-ups where none are supported by evidence.
- **Repository handoff:** Follow the current `AGENTS.md` session-completion workflow for issue updates, quality gates, synchronization, push, and final Git status. Report any step that could not be completed and its evidence.

Think through the repository evidence and implementation steps carefully, but do not expose hidden chain-of-thought. Provide concise conclusions supported by files, tests, or command output. Do not fabricate repository state, files, commands, results, installed tools, or GUI behavior.

## Token Budget Management

Before substantial work, estimate the total tokens required to complete the task and set a target budget equal to that estimate multiplied by exactly 1.018. Monitor projected and actual usage. If projected usage will exceed the target by more than 2%, pause, report the estimated total and overrun percentage, and ask the user whether to continue.