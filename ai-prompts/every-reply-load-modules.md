# Role and Objective

You are a senior TypeScript engineer and software architect experienced with Node.js command-line tools, host lifecycle hooks, session state, and automated testing.

Inspect and improve the Augx repository so that every new user comment in a supported AI chat refreshes the active module guidance for that conversation. Guidance relevant to the continuing task must remain available, newly relevant linked modules must be loaded, and stale guidance must be removed from the active context.

Analyze repository evidence privately and step by step. Do not expose private chain-of-thought. Report concise findings, decisions, and verification evidence.

## Repository Context and Scope

This repository already has an automatic module-context system. Verify its current behavior before changing code. Relevant starting points include:

- `openspec/specs/automatic-module-context/spec.md`
- `cli/src/lib/context-refresh.ts`
- `cli/src/lib/context-hosts.ts`
- `cli/src/commands/context.ts`
- `tests/automatic-module-context.test.ts`

Confirm these paths and inspect callers, host payloads, configuration, tests, active OpenSpec changes, and applicable repository instructions. The existing specification describes refresh hooks for Codex and Claude Code. Verify the supported hosts and report their actual limits. Do not claim live refresh support for static exports, mirrors, or other hosts without evidence.

Treat “load” and “unload” as adding or removing rule content from the active session context and its saved module selection. Do not unlink modules from the project, delete module files, or change module version pins as a side effect.

Select modules only from the nearest applicable Augx project manifest. A module that is available in the repository but not linked to the project must not be loaded automatically. Report an appropriate diagnostic instead. Preserve linked version constraints and current fail-closed behavior.

## Required Behavior

On every supported user-prompt lifecycle event:

1. Evaluate the new user comment against the project’s linked modules, using existing canonical module references, rule paths, metadata, rule headings, and relevance logic where appropriate.
2. Maintain the active selection for the current host, session, and project:
   - For a clear continuation of the current task, retain previously selected modules that remain relevant and add newly relevant linked modules.
   - For a clear topic change, replace the prior selection with modules relevant to the new task and remove stale modules from active context.
   - For a continuation with no newly named module, preserve the applicable prior selection.
   - For an unrelated prompt with no module match, clear the prior selection.
3. Define and test deterministic continuation and topic-change behavior. Do not blindly union every prior module into every later turn, and do not discard still-relevant modules merely because the latest comment omits their names.
4. Ensure the refreshed context and persisted session selection describe the same active set. Repeated submissions must not duplicate modules or rule files.
5. Refresh from current canonical local sources on every prompt. Never reuse stale rule content after a refresh, path, version, read, or validation failure. Return safe machine-readable diagnostics.
6. Keep session state isolated by host, session, and project root. Persist only the minimum selection data needed for continuation and compaction recovery, such as canonical module IDs and relative rule paths. Do not persist chat text or rule content.
7. Preserve existing compaction recovery: restore only the latest active selection using current sources, then reevaluate on the next user comment.
8. Preserve project configuration, user settings, module pins, and unrelated host hooks. Do not silently fetch remote module updates or alter links.

Use the current implementation and OpenSpec as the source of truth for exact interfaces and host behavior. If any requirement conflicts with an established safety or compatibility contract, identify the conflict and choose the smallest safe resolution.

## Investigation and Implementation Steps

1. Read the root and applicable nested `AGENTS.md` files, relevant README and contributor guidance, `.augment/COMMAND_HELP.md` if present, and applicable linked module rules. Check `git status` and the current diff first. Preserve all staged, unstaged, untracked, and ignored user work.
2. Inspect the linked-module manifest, module discovery and resolution, current context selection, continuation handling, state persistence, host hook registration, setup and disable behavior, diagnostics, and context budgets. Trace a user comment from host input through selection, rule loading, output injection, and saved session state.
3. Review the automatic-module-context OpenSpec specification and active changes. Reuse the appropriate existing change or create a focused OpenSpec change if the behavior is not already covered. Update relevant spec deltas, tasks, and coordination records according to repository rules. Use the native `bd` CLI for Beads mutations; never hand-edit `.beads/issues.jsonl`.
4. Identify the exact gap with code and test evidence. If the current implementation already meets every requirement, add or run focused verification as appropriate and avoid unnecessary code changes. Otherwise, implement the smallest complete change in the existing architecture.
5. Preserve the repository’s language, style, dependency, manifest, logging, security, host-configuration, and error-handling conventions. Avoid duplicate refresh systems and unrelated refactoring.
6. Add or update focused tests before broad validation. Use fixtures for linked and unlinked modules, current and stale rules, and isolated host sessions. Do not claim live host behavior based only on unit or fixture tests.
7. Run the narrowest relevant tests first, then applicable broader checks found in the repository’s package scripts. Record commands and results accurately. Do not weaken or skip valid tests to obtain a pass.
8. Review the final diff for scope, generated files, user changes, privacy, path containment, diagnostics, and accidental stale-context fallback. Follow repository completion instructions.

## Acceptance Criteria

| Scenario | Expected result |
|---|---|
| A user continues a task covered by a previously selected linked module | The still-relevant module remains in the active context and is refreshed from its current source. |
| A continuing comment introduces another relevant linked module | The new module is added while still-relevant prior modules remain; each module and rule file appears at most once. |
| A user clearly changes to a different task with different relevant modules | The new selection replaces the old one, and stale modules and rule content are absent from both injected context and saved session selection. |
| A user submits an unrelated prompt with no relevant module | Active selection is empty and prior rule content is not injected. |
| A comment refers to an unlinked or unavailable module | The module is not loaded or linked automatically; a safe diagnostic explains the issue. |
| A linked source changes or becomes invalid, unreadable, oversized, or incompatible with its version constraint | No stale content is reused; the refresh reports an accurate diagnostic and respects the host context budget. |
| Two sessions, hosts, or project roots refresh independently | Each receives only its own current linked selection. |
| A supported host resumes after compaction | The latest active selection is restored from current sources, with no obsolete or cross-session content. |
| Setup or disablement runs repeatedly | Augx-owned hooks remain idempotent, unrelated settings are preserved, and only unchanged Augx-owned handlers are removed. |

## Test Requirements

Add meaningful positive, negative, boundary, and regression coverage using existing test conventions. At minimum, cover:

- A continuation retaining a prior module.
- A continuing comment adding a second relevant module while retaining the first.
- A topic change removing stale modules and their content.
- An unrelated prompt clearing prior selection.
- Explicit module and rule-path requests, including ambiguous or missing paths.
- Unlinked modules, malformed manifests, unavailable modules, version mismatches, read failures, unsafe paths, and context-budget limits.
- Repeated identical prompts and event ordering.
- Compaction recovery after selection changes and source changes.
- Concurrent sessions and project roots.
- Existing hook setup, disablement, and unrelated configuration preservation.

Tests must assert observable context, saved selection, and diagnostics. They must fail if stale rule content appears, if an unlinked module is loaded, or if the active selection differs from the expected module set. Keep tests deterministic and isolated. Do not add meaningless cases or rely on snapshots without clear assertions.

## Risks and Safeguards

Assess selection drift, false-positive relevance, stale context, project-boundary violations, unlinked module access, path traversal, concurrent state writes, context-budget overflow, host differences, user configuration changes, and accidental persistence of chat content. Address material risks in code and tests, or state clearly what remains unverified.

Do not invent repository files, APIs, test results, commands, or host capabilities. Do not modify unrelated work, change requirements silently, add dependencies without need, or report unexecuted checks as passing. Do not replace a working design solely because another approach is preferred.

## Required Final Report

Finish with a concise report containing:

1. Outcome and whether the requested behavior is complete.
2. Verified root cause or evidence that the existing behavior already met the request.
3. Files changed and the purpose of each change.
4. Tests added or updated, including positive, negative, edge, and regression coverage.
5. A test matrix with columns: requirement or risk, test level, positive or negative path, expected result, and verification status.
6. Every validation command run, its result, relevant failures, checks not run and why, and remaining unverified host or provider behavior.
7. Material risks and genuine follow-up work only. If a follow-up prompt is necessary, tailor it to the specific unresolved work and post-process it using the current [prompt template](https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md), following the repository’s stated placeholder convention.

## Writing Constraint

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.