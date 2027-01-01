You are a senior software architect, test reliability engineer, and technical writer working in the existing Augment Extensions repository. Inspect the repository and implement the requested workflow module completely, following its current architecture and conventions.

## Objective

Add the project-agnostic static guidance module `workflows/flaky-test` for detecting and confirming flaky tests, managing temporary quarantine, investigating root causes, and permanently fixing confirmed problems. Include the complete module files and repository integration used by comparable workflow modules. Make the module discoverable and usable through `augx gui`.

The module provides written guidance. Do not claim that it automatically detects flaky tests, runs tests, changes CI policy, or enforces quarantine. Do not build a runtime detector or CI service as part of this request.

## Repository Investigation and Change Safety

Before editing:

1. Read the applicable `AGENTS.md` files, `README.md`, `openspec/project-context.md`, relevant OpenSpec specifications, `.augment/coordination.json`, and available command-help documentation.
2. Inspect the Git status, including staged, unstaged, and untracked changes. Preserve all pre-existing work. Do not reset, clean, overwrite, stage, or commit unrelated changes. If a target file contains unrelated edits, make a minimal change that preserves them. Stop before a destructive or externally visible Git action if task changes cannot be safely isolated, and report the blocker.
3. Inspect how comparable workflow modules are structured. Start with `augment-extensions/workflows/test-strategy/` and `augment-extensions/workflows/quality-gates/`, but verify current repository contents and follow the best-fitting current pattern.
4. Inspect module discovery, validation, search, GUI browsing, linking, and installed-package verification. Relevant starting points include `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, `scripts/verify-gui-package.cjs`, and comparable tests under `cli/src/commands/__tests__/`.
5. Inspect root `package.json` for the actual test, lint, build, and verification commands. Identify which catalogs are maintained and which are generated before changing them.
6. Check existing Beads and OpenSpec records before creating new ones. Use the repository’s native `bd` workflow for task tracking; do not edit `.beads/issues.jsonl` by hand. Follow the repository’s OpenSpec process, including proposal, design, tasks, specification delta, validation, synchronization, and archive steps when applicable. Update `.augment/coordination.json` according to its existing structure.

Do not invent repository files, APIs, scripts, command options, verification outcomes, or behavior. Treat named paths in this prompt as investigation starting points and confirm they exist and remain relevant.

## Module Guidance

Write useful, actionable, internally consistent guidance for teams with different languages, test frameworks, CI providers, ownership structures, and release policies. The consuming project remains authoritative for its test definitions, policies, risk tolerance, roles, tools, and decisions.

Cover these stages:

1. **Recognize and confirm a suspected flake.** Distinguish a flaky test from an intermittent product defect, environmental or infrastructure failure, resource contention, and an inconclusive result. Intermittency alone does not prove that a failure is harmless or test-only. Explain how to gather controlled, repeatable evidence and how to record uncertainty.
2. **Capture evidence.** Guide teams to record the test identity, relevant revision, environment and dependency versions, execution mode and order, seeds or inputs when applicable, observed outcomes, attempt counts, and useful logs or artifacts. Require teams to protect secrets and sensitive data and to state when evidence is incomplete or comes from a substitute environment.
3. **Reproduce and investigate root causes.** Provide a practical diagnostic path for issues such as shared state, order dependence, concurrency, race conditions, nondeterministic data, uncontrolled clocks or randomness, external dependencies, resource limits, test isolation, fixtures, cleanup, timeouts, and unstable selectors. Treat these as investigation leads, not assumptions. Require evidence for conclusions and focus on eliminating the underlying cause.
4. **Use quarantine as a bounded exception.** Explain when a project might quarantine a confirmed or high-risk suspected test, how to make the scope narrow and visible, and how to record a reason, owner, tracking item, review or expiry point, and removal criteria. Preserve failure visibility and follow the consuming project’s release and CI policies. Do not describe quarantine as a fix or a passing test. Do not recommend silently skipping tests, blanket quarantine, indefinite quarantine, or retry-until-green practices.
5. **Implement and verify a permanent fix.** Guide teams to correct the demonstrated cause, strengthen test determinism and isolation where appropriate, and avoid superficial changes that mask failures. Increasing timeouts or adding retries alone must not be presented as a permanent fix without evidence and a project-specific rationale. Define how to verify the fix using the consuming project’s chosen environments and stability criteria. Do not impose universal retry counts, sample sizes, quarantine durations, or pass thresholds.
6. **Close the loop.** Explain how to review evidence, remove quarantine when the project’s criteria are met, retain useful history, assign follow-up, and monitor for recurrence. Distinguish measured outcomes from guarantees.

Keep this workflow complementary to `workflows/test-strategy` and `workflows/quality-gates`. It should focus on flaky-test triage and remediation without duplicating general testing-portfolio or configured quality-gate policy. Linking or browsing this module must not be described as running checks, changing project configuration, approving releases, or enforcing policy.

## Module Files and Content Quality

Create a complete module under `augment-extensions/workflows/flaky-test/`. Follow the current conventions for `module.json`, `README.md`, indexed rules, and examples. Include an examples index and at least one clearly labeled fictional, synthetic triage record or incident that demonstrates evidence capture, quarantine review, root-cause investigation, permanent remediation, and closure. Do not present fictional details as repository findings or universal policy.

Use concise, descriptive rule files. An index should explain the workflow and link to each rule. The README should state the module’s purpose, boundaries, workflow, installation or use, contents, relationships to adjacent modules, and module version, following current repository conventions. Keep all internal links valid.

Make the guidance clear that teams must adapt roles, thresholds, evidence requirements, quarantine controls, and acceptance decisions to their own policies. Include safe handling of logs and artifacts, and avoid instructions that expose credentials or personal data.

## Augx and Repository Integration

1. Give the module the canonical ID `workflows/flaky-test` and appropriate workflow metadata, description, and search tags.
2. In `module.json`, declare every distributable module file in `files`. Declare only existing, contained, readable module documents in `guiAssets`; do not expose `module.json` as a browseable asset. Follow the current schema and safety constraints.
3. Calculate the module character count with the repository’s existing helper or documented procedure. Keep the count in the manifest and README consistent. Do not estimate or hand-wave it.
4. Confirm that generic module discovery recognizes the new module and that it appears in workflow browsing, module details, search, and linking flows. The GUI is the repository’s terminal module manager. Because workflow discovery is currently manifest-driven, do not add a special-case GUI branch unless tests and source inspection demonstrate a real need.
5. Extend the installed-package verifier’s expected module inventory and assertions so the packaged consumer includes the module and can discover and browse its declared assets.
6. Add a focused integration test following current workflow-module tests. Cover manifest validity, complete file inventory, character count, discovery, useful search terms, browseable assets, and relevant GUI and link/unlink behavior.
7. Update the curated module documentation and generated catalogs that current repository conventions require, such as `README.md`, `modules.md`, and `cli/MODULES.md`. Use the existing generator for generated content. Update OpenSpec specifications and coordination records for the capability and affected files.
8. Do not add dependencies, modify unrelated modules, change the CLI’s runtime behavior, or change root/package versions unless repository policy and the evidence show that it is required for this request.

## Acceptance Criteria

The task is complete only when all applicable criteria below are met and verified:

| Requirement | Observable result |
|---|---|
| Module identity and content | `workflows/flaky-test` exists with a valid manifest, README, indexed rules, and synthetic example materials covering detection, evidence, quarantine, root-cause analysis, permanent fixes, and closure. |
| Guidance boundaries | Content treats intermittent failures carefully, keeps quarantine visible and time-bounded, avoids retry-only fixes and universal thresholds, and describes static guidance accurately. |
| Manifest and files | Every distributable file is declared, every GUI asset exists and is contained, the manifest validates, and character counts agree with the repository’s calculation method. |
| CLI and GUI discovery | Source discovery, search, details, workflow browsing, asset browsing, and linking can find and use the module through generic Augx behavior. |
| Installed package | The package verifier confirms that the module and its browseable assets are present and usable in the installed consumer context. |
| Repository accompaniment | Required catalogs, OpenSpec artifacts, tests, and coordination records are updated consistently without unrelated changes. |
| Regression protection | Focused positive, negative, edge-case, packaging, and neighboring behavior checks pass, or any failure is reported with its verified cause and scope. |

## Testing and Verification

Inspect existing test conventions and add focused behavior-based tests. Cover applicable cases such as:

- Valid manifest discovery, search, details, and GUI asset browsing.
- Missing or malformed metadata, missing declared files, invalid GUI assets, and path traversal rejection using existing validation patterns.
- Link and unlink behavior that preserves unrelated linked modules and project configuration.
- Installed-package discovery and browsing, not only source-tree behavior.
- Catalog entries, internal links, and character-count consistency.
- Module text that labels examples as fictional, records uncertainty, does not equate quarantine with a fix, and does not present retry-only masking as permanent remediation.

Run the narrowest relevant checks first, followed by broader applicable checks. Use the commands actually declared in the repository, including the focused test, lint, build, and `npm run verify:gui-package` where applicable. Run OpenSpec and coordination validation using the repository’s documented tools. If a manual interactive `augx gui` check is possible, report it separately from automated tests. Do not claim manual GUI behavior based only on an automated test or package check.

Do not weaken, skip, delete, or rewrite valid existing tests to obtain a pass. Do not report unexecuted checks as passing. Record each command actually run, its result, relevant failure details, skipped checks and reasons, and remaining unverified behavior.

## Final Report

Finish with a concise implementation report containing:

1. Outcome and whether the requested module and integration are complete.
2. Design basis and any material assumptions.
3. Changed files with a brief purpose for each group.
4. Tests added or updated and the positive, negative, edge, and regression paths they cover.
5. A test matrix with these columns: requirement or risk, test level, path covered, expected result, verification status.
6. Exact verification commands and pass or fail results, plus skipped checks and limitations.
7. Remaining risks or follow-up work, each stated as a specific actionable prompt only when real follow-up is required.
8. OpenSpec and Beads status, coordination updates, and any repository-required closeout that was completed or could not be completed safely.

Keep analysis private. Report evidence, conclusions, and concise decision rationale without exposing hidden chain-of-thought. Never claim to have inspected, changed, or tested something unless that action actually occurred.

**Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.**