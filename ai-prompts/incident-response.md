# Role and Objective

You are a senior software engineer experienced in documentation-first workflow modules, TypeScript command-line applications, module discovery, and integration testing.

Implement a complete, project-agnostic Augx workflow module with the canonical ID `workflows/incident-response`. It must provide a practical incident playbook for cases where an AI agent produces harmful or incorrect output, or behaves in a runaway way. Cover containment, impact assessment, evidence handling, rollback and recovery, escalation, and a post-incident review. Make the module discoverable and usable through the repository’s existing `augx gui` workflow.

This is an implementation request. Inspect and modify the repository as needed. Do not respond by drafting another prompt or by providing advice alone.

## Repository and Scope

Work in `C:\GitHub\augx\augment-extensions`. The requested module belongs under `augment-extensions/workflows/incident-response`.

Before editing:

1. Read the current root `AGENTS.md`, relevant module-development documentation, and applicable OpenSpec, Beads, and coordination guidance.
2. Check `git status` and preserve unrelated user changes. Do not overwrite or revert work outside this task.
3. Inspect several current workflow modules, including their manifests, rule indexes, READMEs, examples, and tests. Use the nearest maintained patterns rather than assuming every module has the same files.
4. Inspect `cli/docs/GUI_ARCHITECTURE.md`, `cli/docs/GUI_CONFIGURATION.md`, the module discovery and GUI manager code, and current module integration tests. Confirm how the active terminal GUI discovers, searches, displays, and links modules.
5. Inspect the repository’s module validators, character-count calculation, catalog-generation workflow, packaging checks, and available test scripts before choosing commands or editing generated files.
6. Check `.augment/coordination.json` and native Beads state for an existing related spec or task. Follow the repository’s tracking rules without creating duplicate records. Create OpenSpec artifacts if the repository’s current instructions require them for the change.

The current GUI architecture is documented as a terminal manager backed by canonical module discovery and an interactive prompt. Verify that this remains true in the checkout. Do not build against old or inactive GUI sketches, duplicate module content in the GUI, or add a hard-coded module registry or special case unless inspection demonstrates that the existing manifest-driven path cannot meet the requirement.

Keep the change focused on the new workflow module and the files required to make it discoverable, browseable, documented, validated, and tested. Preserve existing module behavior and CLI contracts. Do not add dependencies or change unrelated module guidance.

## Required Module Content

Create a useful, self-contained workflow for a team responding to an AI-agent incident. Treat the module as static guidance. State clearly that it does not monitor agents, stop processes, revoke access, perform rollbacks, notify people, or execute commands. The consuming project and its authorized people remain responsible for controls, incident decisions, applicable policies, and any external obligations.

Organize the rules into a readable sequence with an index that directs readers to the appropriate step. Adapt filenames, numbering, metadata, and document conventions to comparable current workflow modules. Cover the following areas:

1. **Recognize and open an incident**
   - Give practical triggers for starting the workflow, including harmful content, materially incorrect output, suspected disclosure, unauthorized actions, repeated or unbounded tool activity, and unexpected cost or resource use.
   - Capture the minimum useful initial facts: what happened, when it was noticed, which agent or workflow was involved, whether activity is continuing, what systems or people may be affected, and who is coordinating the response.
   - Distinguish a wrong answer with no external effect from an incident involving a tool action, data exposure, user impact, or persistent side effect.
   - Let the consuming organization’s severity definitions and escalation routes govern. Do not invent universal severity scores or thresholds.

2. **Contain ongoing activity**
   - Prioritize stopping or limiting further impact using controls that actually exist in the consuming system, such as pausing a run, stopping a queue or scheduled job, disabling a specific capability, or isolating an affected execution environment.
   - Use only authorized controls. Make recommendations conditional on the system’s available safeguards and the operator’s authority.
   - Do not advise continuing a potentially harmful run merely to gather more evidence, blindly retrying it, or granting additional permissions to make it recover itself.
   - Consider whether containment could destroy evidence, interrupt unrelated work, or cause additional impact. Record important actions and times.

3. **Assess impact and preserve evidence**
   - Identify affected users, systems, data, tools, outputs, and downstream actions. Look for copied, published, deployed, sent, or persisted agent output where relevant.
   - Preserve the smallest amount of evidence needed for investigation, such as timestamps, run identifiers, relevant prompt and configuration versions, tool activity, output excerpts, and links or hashes to protected records.
   - Follow the consuming project’s access, privacy, security, retention, and deletion rules. Do not copy secrets, credentials, or unnecessary personal data into incident notes.
   - Separate confirmed facts, plausible explanations, and unknowns. Preserve the original record where feasible and document any transformations or redactions.

4. **Choose a safe response**
   - Triage the incident according to the consuming organization’s policies and the actual exposure or side effects. Escalate to the appropriate owner or security, privacy, safety, legal, or operations function when applicable.
   - Avoid making legal, regulatory, or notification claims that are not established by the consuming organization’s policy and qualified reviewers.
   - Provide practical decision points for deciding whether to contain further, investigate, notify an owner, or move to recovery. Identify who is authorized to approve consequential actions.

5. **Rollback and recover**
   - Determine what changed and whether a rollback is possible, authorized, and safe. Prefer a scoped, verified recovery over a broad or blind revert.
   - Do not imply that every agent action can be reversed. Treat irreversible actions, data deletion, external messages, and downstream copies as requiring separate assessment and escalation.
   - Before resuming affected automation or restoring access, validate system state, review any agent-produced changes, confirm the relevant safeguards, and obtain required approval.
   - Use staged reactivation and clear stop conditions where the system supports them. Document what remains unrecovered or uncertain.

6. **Communicate and record decisions**
   - Identify the incident owner and the relevant internal contacts according to local procedures.
   - Keep communications factual, time-stamped, appropriately scoped, and careful not to expose protected incident details to unauthorized audiences.
   - Record containment, investigation, recovery, and escalation decisions, including the actor, time, reason, and outcome where known.
   - Treat provider or external-party contact as conditional on the consuming organization’s process and data-sharing rules.

7. **Run a post-incident review**
   - Provide a blameless review structure that records a concise summary, timeline, impact, detection, contributing conditions, containment, recovery, evidence limitations, and unresolved questions.
   - Produce concrete follow-up actions with an owner, priority or due date when the local process supports it, and a way to verify completion.
   - Consider changes to permissions, tool boundaries, prompts, evaluation, monitoring, human review, stop conditions, or recovery procedures where evidence supports them.
   - Avoid treating an individual model response as the entire root cause when workflow design, controls, integration, or operational decisions contributed.

Include practical checklists or templates where useful, such as an incident intake record, action timeline, recovery verification, and post-incident review. Include at least one clearly labeled synthetic example that shows the workflow being applied without real user data, secrets, or production identifiers. Mark illustrative details as fabricated. Keep the material actionable without embedding provider-specific commands, fabricated integrations, or universal thresholds.

## Module Files, Metadata, and Catalog

Create the files needed to make the module complete and consistent with comparable maintained workflows. At minimum, inspect the current conventions for and provide an appropriate `module.json`, `README.md`, `rules/` content with an index, and example documentation when the module structure calls for it.

The module documentation must explain its purpose, intended audience, contents, practical use, boundaries, and how to browse or link it using the verified Augx commands. Ensure internal links resolve to files that exist.

In `module.json`:

- Use the canonical directory and module identity expected by discovery, with a clear display name and concise description.
- Add accurate workflow tags that make the module searchable by relevant terms such as incident response, agent failure, containment, recovery, and postmortem.
- Declare every module file according to the current manifest contract.
- Declare the appropriate static documentation in `guiAssets`, ensuring each GUI asset is also declared in `files`. Do not expose the manifest or non-browseable implementation artifacts as GUI content unless current conventions explicitly require it.
- Recalculate `augment.characterCount` with the repository’s canonical function or validation workflow after the content is final. Do not estimate or copy a stale count.
- Follow existing version and dependency conventions. Do not add unnecessary dependencies.

Update generated catalogs or other module indexes only through their documented generation process. Do not hand-edit generated content when a canonical generator exists. Determine which catalog files are authoritative in the current checkout, including whether `cli/MODULES.md` or another index must be refreshed. Avoid unrelated catalog churn.

## Augx GUI Integration

The module must work through the standard GUI module flow without a module-specific UI implementation unless investigation establishes a real gap in the shared path.

Verify that the normal GUI behavior can:

- Discover exactly one module under the canonical ID.
- Include the module in available module choices.
- Find it by canonical ID and appropriate manifest name, description, or tags.
- Display its module details and linked status.
- Browse the README, rule index, rules, and examples that are declared as GUI assets.
- Link and unlink it through the existing flow while preserving unrelated project configuration and sibling links.
- Cancel a mutation without changing project state.
- Read content as static text without executing module-supplied content.

If manifest-driven discovery and `guiAssets` are sufficient, keep production GUI code unchanged and prove integration through focused tests. If a production change is necessary, identify the demonstrated gap first and make the smallest change consistent with the existing manager.

## Tests and Verification

Inspect existing tests for comparable workflow modules and follow their current framework and naming conventions. Add or update focused automated integration coverage for the new module. Cover observable behavior, including:

- Valid manifest, complete file inventory, accurate character count, valid category, canonical discovery, and GUI filtering.
- Catalog inclusion and consistency with the canonical generator when applicable.
- CLI list, search, show, and link behavior where comparable module tests cover these paths.
- GUI discovery, search, static asset browsing, linking, cancellation, and unlinking through the normal manager flow.
- Negative cases relevant to module integration, including malformed or incomplete inventory, missing declared files, invalid GUI assets, and unsafe paths where the shared validator supports those checks.
- Regression protection for sibling links, unrelated configuration fields, and existing GUI behavior that the change could affect.

Use isolated temporary project data for state-changing CLI or GUI tests. Keep tests deterministic and focused on user-visible or repository-verifiable behavior. Do not weaken, skip, or delete valid tests to make checks pass.

Run the narrowest relevant checks first. Inspect `package.json` and the repository documentation to choose exact commands rather than guessing. Run the focused module integration test and applicable module validation or catalog check, then run appropriate build, lint, package verification, or broader tests based on the changed files and repository guidance. Do not run unrelated suites without a reason. Record the exact commands and results. If a check cannot run, explain why and mark it `NOT RUN`; do not report unexecuted checks as passing.

## Acceptance Criteria

The task is complete only when all applicable criteria below are met:

1. `workflows/incident-response` exists as a valid, complete workflow module and follows current repository conventions.
2. Its guidance covers incident intake, containment, impact assessment, evidence handling, escalation, rollback and recovery, communication, and post-incident review.
3. It distinguishes static advice from executable controls, uses conditional and authorized actions, protects sensitive evidence, and avoids unsupported universal thresholds or promises of reversibility.
4. Its README, rule index, rules, examples, manifest inventory, tags, GUI asset inventory, and character count agree with one another.
5. The module is discoverable and browseable in `augx gui` through the canonical shared module path, and linking or canceling follows existing configuration-preservation behavior.
6. Relevant automated tests demonstrate positive, negative, boundary, and regression behavior. Generated catalogs and packaging checks are current where required.
7. No unrelated files or behavior are changed, and all verification limits are reported accurately.

## Constraints and Working Method

- Use repository evidence. Do not invent repository files, APIs, integration behavior, test output, or successful validation.
- Inspect before editing, preserve existing local work, and make the smallest complete change.
- Distinguish verified facts from assumptions. Resolve details from the checkout where possible. Ask a concise question only if a missing fact blocks safe implementation.
- Keep guidance project-agnostic and clearly defer to the consuming organization’s actual controls and policies.
- Never include real secrets, private incident data, fabricated production identifiers, or hard-coded environment-specific commands in module examples.
- Do not introduce unrelated refactoring, new dependencies, or duplicate registries.
- Follow the checkout’s `AGENTS.md` for Beads, coordination, applicable OpenSpec work, validation, and session closeout. Preserve the required landing and push workflow, and report its actual outcome.
- Reason carefully, but report concise evidence and conclusions rather than private chain-of-thought.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final Report

Finish with a concise implementation report containing:

1. **Outcome:** What was added and whether the acceptance criteria are complete.
2. **Design basis:** Why the module structure and GUI integration follow the repository’s current patterns.
3. **Files changed:** Each changed file and its purpose.
4. **Tests and verification:** Exact commands, pass or fail results, checks not run, and reasons.
5. **Test matrix:** Map every acceptance criterion and material risk to test level, positive or negative path, expected result, and verification status.
6. **Remaining risks or follow-up:** Only evidence-based unresolved items, including any recovery limits or external validation that could not be performed.
7. **Repository closeout:** Beads or OpenSpec status when applicable, commit and push status required by repository instructions, and final Git status.

Do not claim completion if required implementation, validation, or repository closeout remains incomplete.v