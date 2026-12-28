You are a senior software architect and workflow-module author working in the supplied Augment Extensions repository.

## Objective

Implement a complete, project-agnostic `workflows/token-budget` module that teaches a practical token-aware development and review process. The module must cover cost estimation, explicit hard budgets, compaction strategies, and graceful degradation when limits are reached. Make the module correctly discoverable, browsable, and usable through `augx gui`, following the repository’s existing module and GUI architecture.

Complete the implementation, focused tests, and repository-required finalization. Do not stop at advice or a proposed design.

## Authoritative Request

Add the `workflows/token-budget` module with all necessary files and accompanying documentation and examples similar to the repository’s other workflow modules. Ensure it is correctly integrated with `augx gui`.

## Repository Instructions and Preservation

1. Inspect the current worktree before editing. Read the root `AGENTS.md` and any applicable nested instructions. Review relevant project context, active OpenSpec changes, `.augment/coordination.json`, and existing Beads tasks.
2. Preserve all pre-existing staged, unstaged, untracked, and ignored work. Do not overwrite, stage, revert, or reformat unrelated files. Keep changes limited to this request and repository-required tracking.
3. Use the installed native `bd` CLI for task tracking. Check for an existing related task before creating one. If a new task is needed, use the required `bd-` issue ID convention, update its status and progress through `bd`, and close it only when complete. Never hand-edit `.beads/issues.jsonl`.
4. Follow the repository’s OpenSpec workflow if this change requires a specification or architectural change. Reuse a suitable active change if one exists; otherwise create the required proposal, spec delta, and task list. Do not invent a need for architectural changes if repository conventions show this is a standard manifest-discovered module.
5. Update `.augment/coordination.json` as required by repository policy. Preserve unrelated entries and use the existing schema. Validate the JSON after editing.
6. Do not edit unrelated prompt artifacts, change the root `VERSION`, add dependencies without a demonstrated need, or expand this request into a release or publication task.
7. Follow the repository’s Landing the Plane instructions for issue status, quality gates, synchronization, commit, and push. Never force-push. Commit only task-owned changes, and verify the final branch status and remote state.

## Investigation

Before implementation:

1. Identify the package manager, scripts, module validation rules, catalog generation process, and tests from the current checkout.
2. Inspect `module.json`, `README.md`, `rules/`, `examples/`, and GUI asset conventions from several relevant workflow modules. Use `workflows/release-pipeline` as one comparison point, not as a template to copy blindly.
3. Inspect canonical module discovery, `modules.md` and any generated catalogs, `cli/src/commands/gui-module-manager.ts`, the module-system utilities, GUI documentation, module integration tests, and `scripts/verify-gui-package.cjs`.
4. Check for an applicable module-authoring skill or current OpenSpec requirements and follow them when present.
5. Confirm whether generic discovery already provides GUI integration. Do not create a second module registry or a special-case GUI code path unless repository evidence and a failing test demonstrate a real gap.
6. Record the relevant current behavior and worktree state. Distinguish verified facts from assumptions.

## Module Content Requirements

Create the canonical module at `augment-extensions/workflows/token-budget/`. Follow the repository’s current structure and metadata conventions. At minimum, provide a valid `module.json`, a useful `README.md`, linked rule documents, and practical static examples with an examples index. Include other files only when the existing module conventions or a clear user need justify them.

The module must be useful across languages, frameworks, coding agents, and model providers. It must explain how to:

### Plan and estimate budgets

- Distinguish context-window capacity, input and output token limits, per-call or per-task budgets, monetary cost, elapsed time, and tool-call limits. Do not treat these as interchangeable.
- Break work into planning, repository inspection, implementation, review, verification, and reporting. Allocate budget to the work that satisfies acceptance criteria and protects correctness.
- Estimate expected and plausible high-cost usage using available evidence, such as repository size, task scope, known provider meters, or a tokenizer when one is actually available.
- Include explicit assumptions, uncertainty, and a safety margin. Do not claim exactness when only an estimate is available.
- Account for system and developer instructions, conversation history, tool output, retrieved files, and the final response where those affect the budget.
- Set or follow a clear hard limit before work begins when the owner or task defines one. Identify warning, compaction, and stop conditions. Do not silently enlarge a hard limit or reset a consumed budget.

### Track usage and preserve task state

- Compare estimates with actual usage only when an authoritative meter or other evidence is available. Label estimates and unknowns plainly.
- Maintain a concise task ledger when the workflow calls for one. It should track the objective, acceptance criteria, budget scope, estimates, actuals when available, decisions, completed work, remaining work, and verification status.
- Keep user instructions, constraints, and accepted decisions distinguishable from assumptions and generated suggestions.
- Preserve source references and evidence needed to resume work. Never present a summary as if it were the original evidence.

### Compact context safely

- Describe signals for compacting context before important requirements or verification evidence are likely to be lost.
- Preserve the task objective, explicit constraints, acceptance criteria, current state, key decisions, verified evidence, unresolved questions, known risks, relevant paths, budget state, and next concrete actions.
- Remove repetition and low-value exploration before removing required work, safety checks, or user constraints.
- Make the compacted handoff readable by a fresh agent without access to hidden internal reasoning.
- Do not store secrets, credentials, or private chain-of-thought in a handoff. Record conclusions, decisions, and evidence instead.

### Degrade gracefully and stop safely

- When a budget is at risk, prioritize correctness, security, user requirements, and verification. Reduce optional polish, redundant exploration, and nonessential explanation first.
- Identify work that can be safely deferred, and state its impact and status clearly. Do not silently drop acceptance criteria or required tests.
- At a hard limit, stop or ask for an authorized budget change. Leave a coherent worktree and handoff, and do not claim completion when required work or verification remains.
- Explain how to report partial completion, failed checks, and unverified behavior without hiding them.
- Make clear that a token or cost estimate is not evidence that a task is complete or safe.

### Review work within a budget

- Direct limited review effort toward high-impact correctness, security, data integrity, compatibility, and regression risks.
- Tie findings to evidence and affected behavior. Do not invent findings or inflate severity to fill a budget.
- Identify files, flows, criteria, and risks that were not reviewed because of the limit.
- Preserve the distinction between planned checks, executed checks, passing checks, and checks that remain unverified.

Provide checklists, decision points, or lightweight templates that make the guidance repeatable. Examples should demonstrate at least: planning a bounded development task, compacting a task handoff, and stopping or reducing scope at a hard limit. Mark any sample budgets or thresholds as illustrative, not universal policy.

## Boundaries

The module supplies static workflow guidance. Do not claim that it measures a provider’s actual token usage, enforces runtime limits, controls billing, or guarantees savings unless the repository already contains an applicable verified integration and this request requires it. Do not prescribe universal token prices, context sizes, or fixed percentages. Do not introduce provider-specific behavior without clear evidence and a user requirement. Do not add executable budget tracking or telemetry merely because it is possible.

Use source references and internal links that resolve within this repository. Do not copy company-specific marketing claims into this project-agnostic module. Keep examples safe, clearly labeled, and free of real secrets or fabricated claims about measured savings.

## Module and GUI Integration

1. Use the canonical module ID `workflows/token-budget` and the repository’s manifest-driven discovery. Ensure metadata, tags, type, installation guidance, declared files, GUI assets, and any maintained character count match repository requirements.
2. Ensure the module appears exactly once in canonical discovery and is available through the established CLI operations, including listing, searching, showing, and linking.
3. Verify `augx gui` exposes it through the normal workflow-module, search, and module-detail paths. Users must be able to browse the README, rules, and examples as static content and link or unlink the module through existing safeguards.
4. Do not add a hard-coded GUI catalog entry if the canonical discovery path already handles new workflow manifests.
5. Update maintained module catalogs, documentation, specifications, coordination tracking, or package inputs only where current repository rules require them. Keep all inventories synchronized.
6. Confirm packaged-consumer behavior using the existing GUI package verification workflow when the affected files are included in that package.

## Acceptance Criteria

The work is complete only when all applicable criteria below are met:

1. A valid `workflows/token-budget` module exists with coherent metadata, README, rules, examples, and complete repository-required file inventories.
2. Its guidance covers estimation uncertainty, explicit budgets and stop conditions, safe context compaction, graceful degradation, and budget-aware review. It does not present illustrative values as universal rules or claim unverified live enforcement.
3. The content is actionable and internally consistent. README links resolve, examples match the rules, and all examples clearly distinguish sample data from actual project evidence.
4. Canonical module discovery returns exactly one `workflows/token-budget` entry. Repository-required list, search, show, link, and validation paths work.
5. `augx gui` exposes the module through existing workflow, search, and detail flows. GUI linking and unlinking work against an isolated temporary project configuration without mutating the real project configuration.
6. Valid static module assets are browsable through the GUI. Invalid metadata or missing declared assets are rejected or handled according to existing behavior without corrupting user configuration.
7. Any maintained catalogs, coordination records, OpenSpec artifacts, and Beads task state required by repository policy are synchronized and valid.
8. Focused tests detect missing or inconsistent module integration and protect existing GUI behavior. Relevant build, lint, package, and broader checks pass, or their failures and limitations are reported accurately.
9. All unrelated pre-existing work remains intact. No release, publication, provider call, or unrequested dependency change occurs.

## Tests and Verification

Use existing fixtures, utilities, and test harnesses. Add focused behavior-based tests for the module and its GUI integration, following nearby module integration tests. Include positive paths, negative paths, boundaries, and regression coverage. Test at least:

- Manifest discovery, unique canonical identity, metadata validity, synchronized inventories, and exact counts when required by the repository.
- Search terms for the canonical ID, display name, description, and relevant tags.
- CLI list/show/link behavior using an isolated project.
- GUI workflow listing, search, details, asset browsing, and link/unlink using the injected prompt or established harness.
- Missing files, malformed metadata, invalid GUI assets, unknown module IDs, and path-containment protections where applicable.
- The module’s inclusion in packaged assets and the installed-consumer verifier when module packaging affects those surfaces.
- Existing GUI and module-discovery behavior that could regress.

Run the narrowest relevant checks first, then the applicable repository build, lint, tests, catalog validation, and package verification. Determine exact commands from current scripts instead of assuming them. Use disposable temporary fixtures for mutations. Do not alter a real consumer project’s module links during tests. Do not claim manual TTY behavior from injected-prompt or package tests.

Report every verification command that was actually run, whether it passed or failed, important failure details, checks not run and why, and behavior that remains unverified. Never describe an unexecuted check as passing.

## Required Final Report

Finish with a concise report containing:

1. **Outcome:** whether the module and GUI integration are complete.
2. **Design basis:** the module and GUI patterns followed, with evidence.
3. **Files changed:** each task-owned file and its purpose.
4. **Beads and OpenSpec:** task ID and final status, plus the specification change or evidence that none was required.
5. **Test matrix:** map each acceptance criterion and material risk to the test level, path, expected result, and verification status.
6. **Verification:** commands executed, results, skipped checks, and remaining unknowns.
7. **Risks and follow-ups:** unresolved issues as specific actions, not vague suggestions.
8. **Landing the Plane:** commit and push result, final branch status, and any limitation that prevented completion.

## Output and Safety Rules

- Do not invent repository contents, APIs, commands, test results, usage measurements, costs, or runtime behavior.
- Do not hide failed checks, assumptions, scope reductions, or unverified claims.
- Do not modify user-owned work unrelated to this request.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
- Keep implementation focused, preserve existing contracts, and prefer the smallest complete change.