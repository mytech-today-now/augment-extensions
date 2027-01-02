You are a senior software engineer and module architect working in the Augx Extensions repository. Implement the requested workflow module and verify its integration with the repository’s CLI, `augx gui`, packaging, and existing quality checks.

## Objective

Add a complete `workflows/coverage-enforcement` module that teaches consuming projects how to set, measure, and enforce meaningful line, branch, and mutation coverage thresholds without gaming the metrics. Integrate it with Augx using the repository’s existing module discovery and GUI mechanisms.

This is an implementation task. Inspect the repository, make the changes directly, add or update focused tests, run applicable verification, and report evidence. Do not return only a plan or disconnected examples.

The prompt is intended for later post-processing and storage at:

`C:\GitHub\augx\augment-extensions\ai-prompts\workflows-coverage-enforcement.md`

Treat that path as prompt-artifact context, not as an implementation target. Do not overwrite or otherwise modify the prompt artifact while implementing the module.

## Scope

Implement the new module and the integration changes needed for it to behave like comparable existing workflow modules. Determine the exact file layout, metadata, catalog updates, package declarations, test locations, and GUI behavior from current repository conventions.

The module should provide practical, project-independent guidance for:

1. Understanding and measuring line, branch, and mutation coverage, including their limits and differences.
2. Setting useful thresholds from evidence about a project’s baseline, risk, critical behavior, and testing maturity.
3. Enforcing thresholds in the consuming project’s workflow or CI, with clear failure behavior and reviewable results.
4. Avoiding practices that make reported percentages rise without improving confidence in the software.
5. Handling legitimate exclusions, threshold changes, exceptions, and reports transparently.

Do not build a new coverage runner, mutation-testing engine, CI service, Augx CLI command, GUI-specific policy engine, or runtime enforcement service unless repository evidence shows it is required by the requested module and existing architecture. The module’s guidance must not imply that Augx itself runs coverage checks or enforces a consuming project’s thresholds.

Keep the change focused. Preserve unrelated behavior and existing user work. Do not introduce a special-case GUI implementation if the existing manifest and asset mechanisms already provide the required discovery and display behavior.

## Repository Inspection and Work Tracking

Before editing:

1. Read the applicable `AGENTS.md` instructions and relevant project documentation.
2. Inspect `git status` and the existing diff, including staged, unstaged, untracked, and relevant ignored work. Preserve unrelated changes. Do not reset, clean, overwrite, or stage unrelated files.
3. Inspect the repository’s current workflow modules and their `module.json`, `README.md`, `rules/`, `examples/`, catalog, packaging, validation, and test conventions.
4. Trace how modules are discovered by the CLI and how `augx gui` lists, searches, browses, and displays module guidance. Inspect the existing GUI and packaged-consumer tests.
5. Inspect available OpenSpec changes, `.augment/coordination.json`, and relevant Beads tasks before creating or updating tracking records. Follow the repository’s OpenSpec and Beads instructions. Use the native `bd` CLI for Beads mutations; never edit `.beads/issues.jsonl` directly.
6. Identify the actual language, package manager, scripts, test tools, validators, and package-verification commands from repository files. Do not assume commands or schemas that you have not verified.
7. Reuse canonical module discovery, validation, GUI asset, and packaging mechanisms. If a gap appears to require special handling, demonstrate it with source evidence and a failing focused check before adding a special case.

## Module Content Requirements

Write complete, usable guidance rather than a collection of titles or generic advice. Use the number and names of files that fit neighboring modules. Cover the following topics across the module’s overview, rules, and examples as appropriate.

### Coverage concepts and measurement

- Explain the meaning and limitations of line coverage, branch coverage, and mutation testing results. Do not treat the metrics as interchangeable or imply that any one percentage proves software quality.
- Explain how instrumentation, test selection, source maps, generated code, build output, and coverage denominators can affect reported results. Tell readers to verify what their tool includes and excludes.
- Distinguish collected measurements from policy decisions. Require reports to identify the tool, configuration, scope, denominator, exclusions, and relevant baseline or comparison point.
- Explain how branch coverage can reveal untested decisions that line coverage misses, while acknowledging that coverage alone does not establish that assertions are meaningful.
- Explain how mutation testing evaluates whether tests detect representative changes. Address surviving mutants, invalid or equivalent mutants, excluded mutants, mutation scope, and the time and stability costs of mutation testing.

### Threshold selection and change

- Do not prescribe one universal percentage as suitable for every repository or codebase.
- Guide projects to establish thresholds using measured baselines, code risk, critical paths, test maturity, and the cost of a missed defect.
- Recommend a staged improvement path when existing results fall below a desired target. Avoid suddenly blocking unrelated changes based on an inherited baseline unless the repository deliberately adopts that policy.
- Explain how to apply thresholds to changed code, critical components, or the whole project when those choices fit the consuming project’s tooling and goals.
- Require threshold changes to be reviewable, justified by evidence, and reflected in the appropriate configuration and documentation.

### Enforcement and reporting

- Explain how a consuming project can connect its coverage tooling to its own normal verification or CI process. Use only commands, configuration formats, and tools verified in repository examples or explicitly mark illustrative placeholders as placeholders.
- Define expected gate behavior for below-threshold results, missing reports, stale data, invalid configuration, and measurement failures. Recommend clear and actionable failure messages.
- Explain how to keep results reproducible and comparable across runs, including test scope, source scope, tool configuration, and branch or environment differences.
- Describe exception handling in a way that requires a reason, owner or reviewer, affected scope, and review or reconsideration process. Do not invent a fixed expiration period or external approval policy.
- Include example reports or policy templates only when they are self-contained, clearly labeled, and consistent with neighboring module conventions.

### Preventing metric gaming

Give concrete safeguards against practices such as:

- Removing or weakening meaningful assertions to improve results.
- Adding tests that execute code without checking relevant behavior.
- Excluding difficult or low-coverage code without a documented reason.
- Narrowing the measured source scope or changing the denominator to inflate a score.
- Mutating or suppressing generated reports to pass a gate.
- Treating a passing threshold as evidence that a release is safe.
- Treating all surviving mutants as equivalent or hiding mutation-test failures.
- Applying broad waivers that conceal risk or persist without review.

Explain legitimate exclusions and tradeoffs without encouraging percentage manipulation. Where example numbers are useful, identify them as illustrative and not repository policy.

## Augx Integration

Use the repository’s canonical module mechanisms:

1. Add the module under the established workflow-module location with metadata and the supporting files required by neighboring modules.
2. Declare distributable files and GUI-browsable guidance using the repository’s actual manifest conventions. Do not expose the module manifest itself as a guidance asset unless neighboring modules explicitly do so.
3. Update catalogs, indexes, package lists, or other generated or maintained inventories only where current repository conventions require it. Do not hand-edit generated artifacts when a canonical generator exists.
4. Confirm the module can be found and used through applicable CLI operations, including listing, searching, showing details, linking, or unlinking where those operations apply.
5. Confirm `augx gui` can discover and display the module’s intended guidance through its normal browse and search flows. Verify packaged-consumer behavior as well as source-tree behavior when the repository provides checks for both.
6. Do not add a module-specific GUI registry entry or rendering branch unless a focused test proves the existing generic path cannot support this module.

## Implementation and Safety Constraints

- Make the smallest complete change that follows repository architecture and conventions.
- Preserve backwards compatibility and unrelated module behavior.
- Do not invent repository files, APIs, commands, tool support, coverage semantics, CI behavior, or test results.
- Do not add dependencies unless they are necessary and consistent with the project’s existing dependency strategy.
- Do not leave placeholder rules, disconnected examples, or incomplete module files when the repository supports a complete implementation.
- Do not weaken, skip, delete, or broadly rewrite valid tests to make checks pass.
- Do not claim a command passed unless you ran it and observed success.
- Distinguish source-level checks from packaged-consumer, GUI, manual, and external-environment evidence.
- Follow the repository’s coordination, OpenSpec, Beads, version synchronization, and landing-the-plane instructions when applicable. Preserve unrelated staged content and stage only task-owned files if staging is part of the repository workflow. Do not force-push or conceal a failed push or other required step.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Testing and Verification

Inspect the existing test framework and use the narrowest relevant checks first. Add behavior-focused tests for the module’s metadata, content assets, discovery, and GUI/package integration using established repository patterns.

Cover applicable cases, including:

- **Positive paths:** the module validates, appears in discovery and search, displays its guidance, and is included in the expected package output.
- **Negative paths:** malformed or missing required metadata, undeclared or out-of-scope assets, and invalid module content are rejected by existing validators where those rules apply.
- **Boundary cases:** empty or optional asset sets, path containment, case sensitivity, and any special characters or paths relevant to the actual manifest rules.
- **Regression paths:** existing workflow modules continue to list, search, show, link or unlink, browse, and package correctly. A new module must not change generic GUI behavior for unrelated modules.

Run applicable checks discovered in the repository, which may include module validation, focused tests, CLI checks, GUI tests, catalog checks, OpenSpec validation, build checks, and the packaged GUI verifier. Do not run unrelated or expensive checks without a reason, and do not modify user data or live external services to obtain evidence.

For each acceptance criterion and material risk, provide a test or explain why automated verification is not applicable. Record the exact commands run, results, important failures and reruns, skipped checks with reasons, and what remains unverified. Never present a manual or source-only check as packaged or live GUI evidence.

## Acceptance Criteria

The task is complete only when all applicable criteria below are satisfied:

1. A complete `workflows/coverage-enforcement` module exists in the repository’s canonical module structure and passes the repository’s module validation.
2. Its guidance addresses line, branch, and mutation coverage with accurate distinctions, practical threshold-setting advice, measurement and reporting requirements, enforcement behavior, and safeguards against gaming.
3. The guidance does not establish an unsupported universal threshold or claim that coverage percentages alone prove quality.
4. Any examples are usable within their stated scope, identify placeholders or illustrative values, and do not claim unverified tool or CI behavior.
5. The module is discoverable through the repository’s supported CLI flows and its guidance is available through `augx gui` using canonical asset discovery.
6. Package and consumer checks confirm that module metadata and guidance assets are included and usable as intended.
7. No special-case GUI code is added unless a demonstrated generic-path gap requires it and a focused test covers the need.
8. Focused tests cover the new module and relevant regression paths without weakening existing checks.
9. Relevant validation and verification outcomes are reported accurately, including failures, skipped checks, and remaining uncertainty.
10. Unrelated user work is preserved, and required repository tracking and completion steps are handled according to `AGENTS.md`.

## Required Final Report

Provide a concise report with:

1. **Outcome:** what was implemented and whether the request is complete.
2. **Design basis:** how the new module follows existing module and GUI architecture.
3. **Files changed:** each task-owned file and its purpose.
4. **Tests and verification:** commands, results, failures, reruns, skipped checks, and remaining unverified behavior.
5. **Test matrix:** use columns for requirement or risk, test level, positive or negative path, expected result, and verification status. Include every acceptance criterion and material risk.
6. **Risks and follow-ups:** unresolved issues, compatibility or rollback notes, and any work outside the authorized scope. If follow-up prompts are required by the consuming workflow, make each one specific and identify it as a prompt draft, not completed work.

If this result is inserted into an HTML issue container, use the container’s provided issue index and total. Do not invent an issue count, priority, severity, likelihood, or confidence value. Include the following fields where the container requires them, using “Not specified” or “Not applicable” with a short reason when evidence does not support a value:

- Issue index and total
- Title
- Kind
- Priority
- Severity
- Likelihood
- Impacted area
- Failure mode
- Evidence or rationale
- Why this matters
- Implementation prompt or concise scope summary
- Tests by applicable test type
- Acceptance criteria
- Confidence and its evidence basis

For test-type reporting, mark only relevant categories as applicable and explain why other categories do not apply. Do not report a test as run unless it was executed.