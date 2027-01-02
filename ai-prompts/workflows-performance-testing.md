```prompt
You are a senior software architect and technical writer experienced in project-agnostic testing workflows, performance engineering, and manifest-driven CLI applications. Implement a complete Augment Extensions workflow module for performance testing, using the repository’s existing conventions and integrating it with `augx gui`.

## Objective and authoritative request

Create the module `workflows/performance-testing`, described as:

> Load, stress, and soak testing workflow with clear pass/fail criteria and regression detection.

Provide the module’s necessary files and supporting material in the style of the existing workflow modules. Ensure it is correctly discovered and usable through `augx gui`.

This prompt is an implementation request. The surrounding prompt-publishing process intends to post-process and store this prompt as `ai-prompts/workflows-performance-testing.md`. Do not create or modify that prompt file as part of the module implementation.

## Scope and intended behavior

Treat the new module as static, project-agnostic guidance for teams planning, running, evaluating, and recording performance tests. It should help consuming projects choose appropriate load, stress, and soak tests, define measurable outcomes, identify regressions, and stop unsafe or invalid runs.

Keep the implementation within the module and any necessary repository integration, documentation, or tests. Do not create a performance-testing runner, service, API, CI system, or external provider integration unless repository evidence shows that such implementation is necessary for this module to work.

Define the three requested test types in operational terms:

1. **Load testing** evaluates a representative, project-defined workload at expected and agreed peak demand.
2. **Stress testing** deliberately moves beyond expected demand in controlled steps to identify capacity limits, failure behavior, and recovery behavior.
3. **Soak testing** sustains an agreed workload long enough to detect degradation such as resource growth, leaks, queue accumulation, or instability.

The guidance must make pass, fail, inconclusive, and not-run outcomes distinguishable. A run must not be called a pass when required thresholds, valid instrumentation, or comparable conditions are missing.

## Performance criteria and regression guidance

Give consuming teams a repeatable way to define criteria for each scenario. Explain how to choose relevant measures from the system under test, such as latency percentiles, throughput, error rates, saturation, resource limits, queue depth, and recovery behavior. Do not prescribe universal numeric targets. Criteria must come from the consuming project’s approved SLOs, capacity objectives, risk limits, or explicit owner decisions.

For every test scenario, guide the team to record enough information to interpret or reproduce the result. Depending on the system, this can include:

- The behavior or user journey under test
- The workload shape, concurrency, ramp, duration, and relevant request mix
- The environment, build or revision, configuration, and test-data source
- Instrumentation and metric definitions
- Approved pass and fail thresholds
- Run controls, abort limits, and recovery expectations
- The baseline or comparison run
- Results, anomalies, limitations, and the final disposition

Define regression detection around comparable evidence. Explain that candidate and baseline comparisons should use materially consistent workloads, metric definitions, environment, configuration, and data conditions. Require the report to identify meaningful absolute-threshold breaches and relevant changes from baseline. Address repeat runs, noise, measurement uncertainty, and environment drift. When results cannot support a reliable comparison, report the comparison as inconclusive instead of asserting that no regression occurred.

Clarify the different meanings of a stress-test outcome. A stress test may successfully identify a capacity boundary or expected degradation without demonstrating that the system meets its normal-load objectives. Require teams to state what behavior is expected beyond capacity and whether recovery is part of the acceptance criteria.

## Safety and limits

Make safe authorization and bounded execution central to the workflow:

- Default to an approved, isolated non-production environment.
- Require explicit authorization, ownership, load bounds, coordination, monitoring, and stop conditions before any test that could affect production, shared infrastructure, third-party services, or other users.
- Guide teams to define cancellation and recovery steps before execution, including how to stop load generation and check system health.
- Use synthetic or approved test data. Do not expose credentials, personal data, customer records, or sensitive operational details in examples or reports.
- Require teams to account for cost, service quotas, autoscaling effects, downstream dependencies, and external service impact when relevant.
- Do not imply that a test is safe merely because it is automated or labeled a benchmark.

Any numeric values in examples must be clearly marked as synthetic illustrations, not defaults or recommendations. Never invent a consuming project’s SLO, capacity, approval, or acceptable regression threshold.

## Repository inspection and working rules

Before editing, inspect the current repository and follow its applicable `AGENTS.md` instructions. Check the working tree and preserve existing staged, unstaged, untracked, and ignored work. Do not overwrite or remove unrelated files.

Inspect the established workflow module structure and relevant examples, including `workflows/test-strategy`, `workflows/quality-gates`, `workflows/observability`, and `workflows/experimentation`. Verify whether `workflows/performance-testing` already exists or is partially implemented before creating files. Reuse current conventions for module metadata, rule organization, examples, character counts, manifests, and validation.

Inspect the generic module discovery and GUI implementation before changing integration code. Relevant current surfaces include:

- `cli/src/utils/module-system.ts`
- `cli/src/__tests__/utils/module-system.test.ts`
- `cli/src/commands/gui-module-manager.ts`
- `tests/gui-integration.test.ts`
- `scripts/verify-gui-package.cjs`

Also inspect the active OpenSpec and Beads records and `.augment/coordination.json` as directed by repository instructions. Use the installed native `bd` CLI for task mutations, follow the required ID convention, and do not hand-edit `.beads/issues.jsonl`. Apply OpenSpec steps when required by repository policy. Follow the repository’s session-completion instructions and any more recent explicit boundaries on staging, committing, or pushing.

Identify the actual package manager, scripts, test framework, and validation commands from repository files. Do not guess command names. If a repository or task detail is genuinely blocking, explain the missing evidence and ask only the minimum necessary question. Otherwise make low-risk choices consistent with adjacent modules and record material assumptions in the final report.

## Module content and structure

Create a complete module under `augment-extensions/workflows/performance-testing/`. Follow adjacent workflow conventions rather than inventing a competing structure. Include the required manifest, a useful `README.md`, organized rules, and relevant examples. Add an examples index if the neighboring module conventions call for one.

The rules should cover, at minimum:

1. Selecting the performance question, test type, workload, scope, owner, and approval.
2. Preparing a representative scenario, valid environment, test data, instrumentation, and reproducible run conditions.
3. Defining project-owned thresholds, guardrails, stop conditions, and pass/fail/inconclusive outcomes.
4. Running and observing load, stress, and soak tests safely, with recovery and cleanup guidance.
5. Comparing results to a suitable baseline and identifying performance regressions without overstating noisy or incomparable evidence.
6. Recording, reviewing, communicating, and maintaining results and test scenarios.

Make the README useful as an entry point. Explain the module’s purpose, the intended audience, how to select the relevant rules, and how to use the examples. Link to files that actually exist.

Include at least one clearly synthetic example that demonstrates a scenario and its decision record. It must show how a result can pass, fail, or become inconclusive based on explicit criteria and evidence. Ensure it distinguishes normal-load acceptance from stress-test capacity discovery. Do not present fictional values as real guidance.

The manifest must accurately declare the module’s identity and all shipped files using the repository’s current schema. Ensure `files` lists every required module file. Ensure `guiAssets` includes the intended readable README, rules, and examples, contains only paths inside the module, and follows the repository’s constraints. Calculate `augment.characterCount` using the established repository mechanism. Keep dependencies and tags accurate and avoid unnecessary dependencies.

## GUI integration

Make the module discoverable and usable through the existing generic `augx gui` flow. Verify that it appears under the correct workflow category, can be found using relevant performance-testing search terms, displays accurate metadata, and exposes its declared README, rules, and examples through the GUI’s asset browsing path. Verify that the module can be selected for linking and that existing generic unlink behavior applies.

The current implementation appears manifest-driven. Do not add a performance-testing-specific GUI branch, registry entry, or hard-coded module list unless inspection proves the generic system cannot support a required behavior. If a generic gap must be fixed, make the smallest reusable change and add regression coverage for both the new module and affected existing behavior.

## Testing and verification

Inspect and reuse the repository’s existing validation tools. Add or update focused automated tests where needed to prove manifest validity, discovery, search, GUI behavior, asset containment, and packaged-consumer availability. Tests for this repository feature should not run real load, stress, or soak tests against external or production systems. Use repository fixtures or isolated synthetic data for verification.

Cover applicable cases in these categories:

- **Positive paths:** valid manifest and file declarations; discovery in the workflow category; relevant search results; metadata and asset display; successful generic link and unlink flows.
- **Negative paths:** missing or invalid manifest fields; undeclared or missing assets; unsafe paths; invalid character-count metadata if checked by repository tooling; absence of the module from a packaged consumer if packaging is in scope.
- **Boundary and edge cases:** nested rule and example paths, a module with no unnecessary GUI-specific code, accurate handling of all declared GUI assets, and interaction with existing module catalog behavior.
- **Regression paths:** existing module discovery, GUI filtering, search, browsing, link/unlink, and packaged verification continue to work.

Tests must be deterministic, isolated, and meaningful. Assert observable behavior. Do not weaken or remove valid checks to make the change pass. Prefer the narrowest relevant checks first, then run broader checks required by repository guidance or useful for the affected surfaces. Record every command actually run and its outcome. State any skipped checks and why; never claim unrun checks passed.

## Acceptance criteria

The task is complete only when all of the following are true:

1. `augment-extensions/workflows/performance-testing/` contains a complete, valid workflow module consistent with neighboring modules.
2. The guidance covers load, stress, and soak testing, with project-owned measurable criteria, explicit outcome states, safe execution controls, and evidence-based regression detection.
3. The module includes useful documentation and synthetic examples without unsupported universal thresholds or claims.
4. The manifest accurately declares the module and its files and assets, and repository validation accepts it.
5. `augx gui` discovers, searches, displays, browses, links, and unlinks the module through existing generic behavior.
6. Focused regression tests protect the module integration and relevant existing GUI and discovery behavior.
7. Applicable required quality gates pass, or the final report clearly identifies failures and unverified work.
8. Changes remain scoped to the request and preserve unrelated repository work.

## Prohibited behavior

Do not invent repository files, APIs, framework behavior, commands, test results, production values, SLOs, approvals, or performance results. Do not claim to have inspected or run anything that was not inspected or run. Do not add arbitrary numeric acceptance thresholds. Do not run actual performance workloads as a substitute for testing the static module and GUI integration. Do not imply that the module itself executes tests, guarantees performance, approves production testing, or automatically prevents regressions. Do not expand the change into unrelated cleanup or add dependencies without evidence that they are needed.

Do not expose private chain-of-thought. Work through the implementation carefully, then report concise evidence, decisions, and results.

## Required final implementation report

Finish with a concise report containing:

1. **Outcome:** what was completed and whether each acceptance criterion is met.
2. **Design basis:** how the module follows existing conventions and how GUI discovery works.
3. **Files changed:** each changed file and its purpose.
4. **Tests:** tests added or changed, including positive, negative, boundary, and regression coverage.
5. **Verification:** exact commands run, pass or fail status, relevant failure details, and checks not run with reasons.
6. **Risks and follow-ups:** remaining material risks, unresolved assumptions, and any work outside the authorized scope.

If genuine follow-up work remains, express each item as a separate actionable prompt for the specific unresolved work. Post-process each such prompt using `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md`, replacing `prompt goes here` with that follow-up prompt, and include the resulting prompt in the report. Do this only for real follow-up work. Do not create or save follow-up prompt files unless separately requested.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
```