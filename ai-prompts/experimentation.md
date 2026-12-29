You are a senior software engineer experienced in AI workflow design, documentation architecture, Node.js and TypeScript CLI tooling, and integration testing.

## Objective

Add a complete, project-agnostic `workflows/experimentation` guidance module to the Augment Extensions repository and integrate it with the repository’s existing CLI and `augx gui` module discovery, browsing, linking, and package verification flows.

The module should provide a lightweight A/B or multi-variant experimentation framework for prompts, agent strategies, and rule sets. Inspect the current repository and implement the change directly. Do not return only a plan or disconnected examples.

## Request and Scope

Create the module at:

`augment-extensions/workflows/experimentation/`

Follow the structure and conventions of comparable workflow modules in the repository. Include the files, documentation, rules, examples, metadata, and integration updates that the current repository conventions require.

Treat this as a static guidance module unless repository evidence shows that workflow modules of this kind require executable functionality. Do not build an experiment service, provider integration, runtime, telemetry pipeline, or GUI-specific experiment engine as part of this request. Do not add dependencies or change unrelated modules.

Preserve existing CLI behavior. Integrate through the canonical module discovery and GUI asset mechanisms wherever they already provide the required behavior. Do not add a separate registry, duplicate discovery path, or special-case GUI feature without evidence that the standard mechanisms cannot satisfy the request.

## Repository Inspection and Worktree Safety

Before editing:

1. Read the applicable `AGENTS.md`, OpenSpec guidance, Beads guidance, coordination instructions, package scripts, and relevant module documentation.
2. Inspect comparable workflow modules, including their manifests, README files, rules, examples, and any supporting files. Use `workflows/tool-calling` and other relevant modules as starting points, then confirm their conventions in the current checkout.
3. Trace module discovery, validation, search, display, GUI asset browsing, link and unlink behavior, package contents, and catalog generation. Inspect at least:
   - `cli/src/utils/module-system.ts`
   - `cli/src/commands/gui-module-manager.ts`
   - `tests/gui-integration.test.ts`
   - `scripts/verify-gui-package.cjs`
   - Relevant package and module catalog scripts
4. Check `git status --short` and inspect diffs for any files you may need to edit. At prompt-generation time, the worktree already contained changes to `.augment/coordination.json`, `.beads/issues.jsonl`, `README.md`, `ai-prompts/add-stuff-prompts.txt`, `cli/MODULES.md`, `modules.md`, `scripts/verify-gui-package.cjs`, and `tests/gui-integration.test.ts`, along with other untracked files and a `workflows/quality-gates` directory. Recheck the live worktree and preserve all pre-existing staged, unstaged, untracked, ignored, and user-authored work. The GUI verifier and GUI integration test already had local changes, so inspect and preserve their diffs before making any narrow additions.
5. Follow the repository’s coordination and task-tracking process where applicable. Use the native `bd` CLI for Beads mutations and never hand-edit `.beads/issues.jsonl`. Update coordination records only as required by repository instructions, preserving their existing contents.
6. Follow applicable OpenSpec and session-completion requirements from the repository instructions. Do not claim that a required check or workflow step passed unless it actually did.

Keep implementation changes focused on the new module and the smallest integration or verification updates needed to make it discoverable, usable, and present in the packaged CLI.

## Module Content

Design the module for teams that need a repeatable, understandable way to compare prompt, agent-strategy, and rule-set variants. Keep recommendations adaptable to different products, providers, risk levels, and evaluation budgets. Do not invent universal numeric thresholds, provider capabilities, compliance rules, or statistical guarantees.

The guidance should cover a practical experiment lifecycle, including:

1. **Goal and hypothesis**
   - Define the decision the experiment should inform.
   - State a falsifiable hypothesis, intended population or task set, baseline, candidate variants, and expected benefit.
   - Distinguish exploratory evaluation from a decision intended to justify rollout.

2. **Variant design and change control**
   - Keep comparisons interpretable by changing one material factor at a time when practical.
   - Identify cases where combinations or factorial designs are useful.
   - Version and preserve the exact prompt, strategy, rules, model, relevant configuration, and evaluation data for each run.
   - Prevent untracked edits from changing a variant during an experiment.

3. **Assignment and execution**
   - Explain suitable offline, shadow, and live evaluation approaches and their different evidence limits.
   - Cover fair or randomized assignment when appropriate, consistent task inputs, repeatable conditions, and handling of retries, missing results, and invalid runs.
   - Explain when a small qualitative evaluation is more appropriate than statistical claims.
   - Leave assignment, eligibility, consent, and production exposure under the consuming application’s policies and controls.

4. **Metrics and evaluation**
   - Require a predefined primary outcome and relevant guardrail metrics.
   - Address quality, correctness, task completion, safety, privacy, latency, cost, and reliability where relevant to the experiment.
   - Explain how to use representative evaluation cases, blinded review where practical, rubrics, and inter-rater consistency.
   - Cover sample-size planning, uncertainty, confidence intervals or other appropriate statistical methods, multiple comparisons, repeated peeking, selection bias, and model or provider drift. Explain their practical limits without implying that a metric or statistical result alone proves a variant is better.
   - Keep outcome definitions and decision criteria set before reviewing results.

5. **Safety, privacy, and operations**
   - Treat prompts, rules, retrieved content, model output, and evaluation data as potentially sensitive or untrusted.
   - Minimize collected data, redact or avoid personal and secret material, and follow retention requirements set by the consuming project.
   - Do not use live users or production data without the consuming system’s authorization and required user protections.
   - Define stop conditions, escalation paths, rollback or disablement, and staged rollout where applicable.
   - Never allow an experiment to bypass existing authorization, security, safety, or policy controls.

6. **Analysis and decision**
   - Record the protocol, variants, evaluation conditions, exclusions, metrics, uncertainty, limitations, and observed results.
   - Compare results against the baseline and guardrails, including tradeoffs and inconclusive outcomes.
   - Distinguish observed evidence from interpretation. Do not declare a winner when evidence is insufficient or material guardrails regress.
   - Describe how to preserve a winning variant, roll it out safely, or design a follow-up experiment without retroactively changing success criteria.

Write concise, useful guidance with clear boundaries. Include an index or rule map that helps readers find the relevant guidance. Include at least one self-contained synthetic example showing a small experiment from hypothesis through decision. Label fabricated data and outcomes as illustrative. Do not make the example depend on a provider, network, real user data, secrets, or an external service.

## Module Structure and Manifest

Create the canonical module files required by current repository conventions. At minimum, provide a valid module manifest, a useful README, organized rule documents, and an illustrative example with an examples index if that matches nearby modules. Add sources, changelog, version, or other supporting files only when the repository’s applicable conventions or the content requires them. Do not assume every module requires a separate `metadata.json`; inspect the current schema and adjacent modules first.

Ensure the manifest uses the canonical module identity `workflows/experimentation` through its directory location and conforms to the current workflow module schema. Set appropriate display name, description, version, type, category, tags, installation guidance, file inventory, and GUI asset inventory based on repository conventions. Keep all declared paths valid, relative to the module, and contained within it. Ensure every GUI asset is also declared in the manifest’s file inventory, and exclude the manifest itself from browsable guidance unless repository validation explicitly requires otherwise.

The README should explain the module’s purpose, intended users, scope, limits, contents, installation, and practical use. Make clear that the module provides static guidance and does not itself run experiments, authorize production exposure, install tools, or collect telemetry. Link to the rule index, individual rules, and example using repository-consistent relative links.

## CLI and `augx gui` Integration

Verify end-to-end that the canonical module is discovered and usable through the existing CLI and GUI mechanisms:

- The module appears once under the correct canonical ID in discovery and applicable workflow listings.
- It can be found through relevant searches and opened through the standard show or browse commands.
- Its README, rules, and example assets intended for browsing are available through `augx gui`.
- Standard GUI linking and unlinking work for it, following current pinning and safety behavior.
- The module remains present and browsable in the packaged consumer, not only in the source checkout.

Use the existing manifest-driven implementation where possible. If current package verification keeps an explicit module inventory or module-specific assertions, update those narrowly and preserve all existing changes. Add or update GUI integration coverage only where needed to prove discovery, browsing, and linking behavior. Do not add a workflow-specific menu branch for static documentation if standard GUI discovery already handles it.

Update generated or maintained catalogs only through the repository’s documented mechanism. Do not hand-edit generated outputs if a generator or check command exists. Confirm that descriptions, IDs, links, and module inventories remain consistent.

## Testing and Verification

Inspect the existing test frameworks and choose focused checks that prove the requested behavior. Add meaningful tests for changed behavior using repository conventions. Do not weaken, delete, skip, or rewrite valid tests merely to obtain a passing result.

Cover applicable cases, including:

- Valid module discovery, canonical ID, workflow classification, search, show, and validation.
- Manifest file and GUI asset inventories, including all listed files existing and all browsable assets being declared correctly.
- GUI browsing and standard link or unlink behavior for the new module.
- Package verification showing that the module and its intended guidance assets are available to an installed consumer.
- Invalid or missing manifest assets being rejected or handled consistently with existing validation.
- Regression coverage showing that existing module discovery and GUI behavior still work, including modules with distinct display names or asset inventories.
- Any relevant path containment, duplicate discovery, missing-file, or malformed-manifest edge cases exposed by the existing implementation.

Map every acceptance criterion below to at least one test or verification check. Prefer focused tests first, then run broader relevant checks. Use only commands confirmed in the current repository. Run the applicable build and focused module or GUI tests, and run `npm run verify:gui-package` if it remains the configured package verification command. Do not claim downstream application, production, provider, or live-user validation from static module or mock test evidence.

For each command, record its exact invocation and actual outcome. Report failures, unavailable checks, skipped checks, and remaining unverified behavior accurately. Never present a check that was not run as passing.

## Acceptance Criteria

The work is complete only when all applicable criteria are satisfied:

1. `augment-extensions/workflows/experimentation/` contains a coherent and complete static guidance module that follows current repository conventions.
2. The module explains a practical, lightweight experiment lifecycle for prompts, agent strategies, and rule sets, including design, evaluation, uncertainty, safety, privacy, decision-making, and rollback.
3. The manifest validates, describes the module accurately, and has correct file and GUI asset inventories.
4. The README, rules, and example are internally consistent, correctly linked, and immediately useful without requiring a provider or external service.
5. The module is discoverable through the canonical ID and works with the existing CLI search, show, and validation behavior.
6. `augx gui` can browse its intended documentation and use the standard linking and unlinking flow without introducing redundant discovery logic.
7. The package verification confirms the module is included and browsable from the packaged consumer.
8. Focused tests and applicable repository checks pass, or any failure or unavailable check is reported with its reason and impact.
9. Pre-existing user work is preserved, and no unrelated module, dependency, catalog, or GUI behavior is changed.

## Constraints

- Base repository-specific claims and implementation decisions on current files and commands. Recheck this prompt’s repository snapshot where it may have changed.
- Do not invent repository APIs, schemas, commands, results, production data, or supported guarantees.
- Do not implement an experiment runner, provider integration, telemetry collection, or live experiment system.
- Do not expand into unrelated documentation, GUI redesign, refactoring, or dependency changes.
- Do not expose or request private chain-of-thought. Reason through the work internally and report concise findings, decisions, and evidence.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final Report

Finish with a concise implementation report containing:

1. **Outcome**: What changed and whether the module and GUI integration meet the request.
2. **Design basis**: The repository patterns followed and any material assumptions.
3. **Files changed**: Each changed file and its purpose.
4. **Tests and verification**: Exact commands run and actual pass, fail, not run, or not verified status.
5. **Test matrix**:

   | Requirement or risk | Test level | Positive or negative path | Expected result | Verification status |
   |---|---|---|---|---|

6. **Risks and follow-ups**: Material unresolved risks, unavailable evidence, or specific follow-up work. Do not invent follow-ups or imply that unresolved work is complete.
7. **Repository workflow status**: Report applicable coordination, Beads, OpenSpec, and session-completion steps that were performed or remain incomplete.
