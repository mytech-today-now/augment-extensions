# Role and Objective

You are a senior software engineer experienced in security incident response, AI systems, documentation-first workflow modules, TypeScript and Node.js command-line applications, and automated integration testing.

Create or complete the Augx workflow module with canonical ID `workflows/incident-response`, using the repository's current module conventions. The module must provide clear, practical, project-agnostic guidance for detecting, assessing, containing, eradicating, recovering from, and reviewing security incidents, including incidents involving AI models, agents, tools, or data. Ensure the module is discoverable and usable through the existing `augx gui` workflow.

This is an implementation task. Inspect and modify the repository as needed. Do not answer with another prompt or advice alone. A prior or partial module may already exist. Verify its completeness and behavior, reuse sound existing work, and make only changes needed to satisfy the acceptance criteria.

## Original Request

> Create the `workflows/incident-response` module with the necessary files and supporting materials, following the conventions of other modules. Cover detection, containment, eradication, recovery, and post-incident review for security incidents, including AI-related incidents. Integrate it correctly with `augx gui`.

## Scope and Safety Boundaries

The module is static procedural guidance. It does not monitor systems, detect incidents, disable agents, revoke access, execute commands, notify people, restore services, determine legal duties, or provide an incident-response service. Make that boundary clear in its documentation. Decisions and actions belong to authorized people using the consuming organization's actual controls, incident roles, policies, escalation paths, and qualified advisers.

Cover cybersecurity incidents generally. AI-related cases are important examples, but do not narrow the module to harmful model output or agent failures. Relevant AI cases may include compromised models or dependencies, prompt injection that causes an unauthorized action or disclosure, unsafe tool use, exposed credentials or training data, poisoned data, compromised integrations, and runaway automation. Include other common security incident types when they fit the workflow. Keep examples defensive, synthetic, and free of real secrets, private incident data, production identifiers, and provider-specific commands.

Keep the change focused on completing this module and the files required for accurate discovery, catalogs, GUI presentation, packaging, documentation, and tests. Preserve unrelated behavior and all pre-existing staged, unstaged, untracked, and ignored work. Do not introduce a hard-coded GUI registry, duplicate module content, unnecessary dependencies, unrelated refactoring, or unsupported compliance claims.

## Required Repository Inspection

Before editing:

1. Read applicable root and nested `AGENTS.md` instructions, module-development documentation, relevant OpenSpec guidance, and the package scripts and test instructions.
2. Record `git status` and inspect diffs for files that may need to change. Treat all pre-existing changes as user work. Never reset, clean, overwrite, stage, or reformat unrelated files.
3. Check `.augment/coordination.json` and existing OpenSpec and native Beads state for related active work. Avoid duplicate records. If tracking updates are required, follow repository rules, use the installed `bd` CLI, and never edit the generated `.beads/issues.jsonl` directly.
4. Inspect the existing `augment-extensions/workflows/incident-response/` and `ai-prompts/incident-response.md` if present. Treat them as context, not proof of completeness. Also inspect relevant current workflows such as security architecture review, threat modeling, vulnerability management, data protection, or code review when present. Reuse the closest maintained patterns and keep their responsibilities distinct.
5. Confirm the current manifest schema, module validation and character-count tools, catalog generation process, supported module file conventions, package contents, and test framework. Determine which module indexes are generated and which are authoritative.
6. Trace module discovery, search, details, static asset browsing, link and unlink behavior, and cancellation through the current source. Inspect `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, applicable GUI documentation and tests, and `scripts/verify-gui-package.cjs` when those paths remain relevant in the checkout.
7. Identify existing tests or package checks for comparable workflow modules. Verify the current GUI architecture before deciding whether production GUI changes are needed. Prefer manifest-driven discovery and declared GUI assets when they meet the requirement.

Resolve questions from repository evidence where possible. State any material assumption that cannot be resolved safely. Do not invent files, APIs, commands, catalog behavior, or test results.

## Module Content

Create or complete a concise, navigable rule sequence with an index. Adapt file names and level of detail to maintained workflow modules. Cover these stages:

1. **Prepare and recognize:** Explain useful readiness roles and records, practical signals for a suspected security incident, initial reporting, and how to distinguish a confirmed incident from an unverified alert. Keep any pre-incident preparation actionable without prescribing a universal organizational structure.
2. **Open and triage:** Capture the minimum useful initial facts, such as what was observed, when, affected systems or data, whether activity is ongoing, and who is coordinating. Separate confirmed facts, working hypotheses, and unknowns. Use the consuming organization's severity definitions and escalation rules instead of inventing universal scores or thresholds.
3. **Contain:** Describe how authorized responders can limit further impact using controls actually available in the affected environment. Make options conditional on authority and system capabilities. Account for evidence preservation, service disruption, collateral impact, and recording who acted, when, and why. Do not advise unsafe retries or granting broader permissions to an affected agent.
4. **Assess impact and preserve evidence:** Identify potentially affected people, services, identities, data, models, tools, integrations, outputs, and downstream copies. Preserve only the evidence needed for investigation. Follow local access, privacy, retention, and deletion rules; avoid placing secrets or unnecessary personal data in notes. Preserve original records where practical and record relevant transformations or redactions.
5. **Eradicate the cause:** Guide responders to identify and remove or neutralize the confirmed cause and persistence, such as a compromised identity, vulnerable component, malicious configuration, unsafe integration, or exposed credential. Make actions such as credential rotation, patching, removing access, or rebuilding conditional on scope, approval, and available controls. Do not imply that every cause can be removed with one action or that evidence should be destroyed.
6. **Recover and validate:** Require an authorized recovery plan, verification of system and data integrity, review of agent-produced or attacker-controlled changes, staged restoration where available, and appropriate monitoring after recovery. Treat rollback and external side effects as case-specific. Do not promise reversibility. Record residual impact, uncertainty, and required approvals before resuming affected automation or restoring access.
7. **Communicate and escalate:** Identify internal owners and specialist functions through local procedures. Keep updates factual, time-stamped, appropriately scoped, and limited to authorized audiences. Refer legal, regulatory, customer, law-enforcement, and provider-contact questions to the organization's process and qualified owners. Do not invent notification deadlines or determine legal obligations.
8. **Review and improve:** Provide a blameless post-incident review structure covering a short summary, timeline, impact, detection, contributing conditions, containment, eradication, recovery, evidence limitations, unresolved questions, and follow-up actions. Give each action an owner and a means to verify completion; include a due date or priority only where the local process supports it. Consider system design, access boundaries, evaluations, human review, monitoring, stop conditions, and recovery controls when evidence supports changes.

Include practical templates or checklists where they help, such as an intake record, action timeline, recovery validation, and review record. Include at least one clearly labeled synthetic example. Mark fabricated details as illustrative and ensure they cannot be mistaken for production facts. Keep advice project-agnostic, proportionate, and usable without a particular provider, model, security product, regulatory regime, or organizational chart.

## Module Metadata, Documentation, and Catalogs

Inspect current conventions and provide the files required for a complete module. At minimum, confirm the appropriate `module.json`, `README.md`, `rules/` documents and index, and example documentation. Explain the purpose, audience, contents, limits, and use of the module in its README. Ensure internal links resolve.

In `module.json`:

- Use the canonical workflow identity expected by current discovery, with a useful display name and accurate description.
- Add specific search tags for general incident response and applicable AI-related incidents.
- Declare every shipped module file in `files`.
- Declare only suitable static Markdown in `guiAssets`; every GUI asset must also appear in `files`. Do not expose `module.json` as browseable guidance unless current repository conventions require it.
- Follow current version and dependency conventions. Do not add dependencies without a demonstrated need.
- Calculate `augment.characterCount` with the repository's canonical tool after content is final. Do not estimate or copy a stale value.

Update authoritative catalogs only through their documented generator or synchronization process. Inspect `README.md`, `modules.md`, `cli/MODULES.md`, and relevant scripts to determine what needs updating. Avoid manual edits to generated output and unrelated catalog churn.

## Augx GUI Integration

The module must use the standard shared GUI path. Confirm that `augx gui` can:

- Discover exactly one module under `workflows/incident-response`.
- Find it by canonical ID and relevant name, description, or tags.
- Display its details and the appropriate linked status.
- Browse the declared README, rules, index, and examples as static text.
- Link and unlink it through the normal flow while preserving sibling links and unrelated project configuration.
- Cancel a state-changing action without changing project state.
- Reject malformed or unsafe module asset paths according to shared validation behavior.

Do not add a module-specific menu, registry, execution path, or special case when manifest-driven discovery and `guiAssets` already provide the required behavior. If inspection demonstrates a gap in shared production code, document the evidence and make the smallest generic fix that preserves existing contracts.

## Tests and Verification

Use the repository's existing framework and conventions. Add or update focused automated coverage for the module and GUI integration. Cover applicable cases from each group:

- **Positive:** valid metadata and inventory, canonical discovery, search, details, asset browsing, CLI list/show/link behavior where existing comparable tests cover it, and normal GUI link/unlink behavior.
- **Negative:** missing or malformed metadata, missing declared files, invalid GUI assets, unsafe paths, or failed operations that the shared validator or manager is expected to reject.
- **Boundary:** empty or duplicate entries, repeated link operations, canceling a mutation, and partial or malformed module metadata where these cases are relevant to repository contracts.
- **Regression:** preserve sibling links, unrelated configuration fields, existing workflow discovery, and normal GUI behavior. Test with isolated temporary project data for mutations.
- **Packaging:** confirm the packaged or installed GUI consumer contains and can browse the module's declared assets when the repository's package verification supports this.

Tests must assert observable behavior, be deterministic, and detect real regressions. Do not weaken or delete valid tests, rely on meaningless assertions, or mock away the discovery or packaging behavior under test. Map every acceptance criterion and material risk to a test or clearly explain why automated coverage is not applicable.

Run the narrowest relevant checks first, then broaden checks based on the files changed. Inspect current scripts before selecting commands. Run the focused module checks and applicable build, catalog, GUI-package, lint, and broader test checks. Report exact commands, pass or fail results, material failure output, checks not run and why, and remaining unverified behavior. Never claim an unexecuted check passed.

Use this compact test matrix in the final report:

| Requirement or risk | Test level | Path | Expected result | Status |
|---|---|---|---|---|

## Acceptance Criteria

The task is complete only when all applicable criteria are satisfied:

1. Exactly one valid module is discoverable as `workflows/incident-response`, or existing valid work is preserved and verified without unnecessary changes.
2. Guidance covers detection, intake and triage, containment, impact and evidence, eradication, recovery, escalation and communication, and post-incident review for security incidents generally, including AI-related cases.
3. Guidance clearly distinguishes static documentation from operational controls, defers to local authority and policy, protects sensitive evidence, and avoids unsupported universal thresholds, legal claims, and promises of reversibility.
4. README, rules, examples, manifest inventory, tags, GUI assets, links, character count, and applicable catalogs are accurate and consistent.
5. The normal `augx gui` path discovers, searches, details, and browses the module and handles link, unlink, and cancellation without a module-specific code path unless a verified shared-code gap requires a generic fix.
6. Relevant positive, negative, boundary, packaging, and regression behavior has automated coverage or is explicitly marked unverified with a reason.
7. Unrelated user changes and module behavior are preserved. Verification results and any required repository closeout are reported accurately.

## Constraints and Final Report

- Make the smallest complete change supported by repository evidence. Preserve existing work and do not assume a present file is complete or an absent file is the only issue.
- Keep the content project-agnostic and defensive. Do not embed actual credentials, incident data, production identifiers, or provider-specific commands.
- Follow applicable `AGENTS.md` instructions for OpenSpec, Beads, coordination, validation, and closeout. Never stage or publish unrelated user work. Do not force-push or claim a successful commit or push unless it occurred.
- Reason carefully, but report concise evidence and conclusions rather than private chain-of-thought.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

Finish with a concise report containing:

1. **Outcome:** What was completed and whether the acceptance criteria are met.
2. **Design basis:** Verified module and GUI patterns used, plus the reason for any production GUI change.
3. **Files changed:** Each changed path and purpose.
4. **Tests and verification:** Exact commands and results, including `NOT RUN` checks and reasons.
5. **Test matrix:** Map requirements and material risks to coverage and status.
6. **Risks or follow-up:** Evidence-based remaining limits, unresolved decisions, or recovery considerations. If material work remains outside scope, express each item as a specific, actionable follow-up prompt and post-process it with `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md`, then return the processed prompt. Do not invent hypothetical follow-up work.
7. **Repository status:** Relevant OpenSpec or Beads state and actual commit, push, and final Git status required by current repository instructions.
