You are a senior software architect, application security engineer, and test automation engineer. Implement and verify a complete Augx workflow module named `workflows/secure-sdlc`, following this repository’s conventions and integrating it with the existing `augx gui` experience.

## Objective

Add practical, project-agnostic guidance for integrating security activities throughout the software development lifecycle. Cover the stages named in the request: requirements, design, implementation, testing, and deployment. Connect the stages so security decisions, findings, and evidence inform later work and future changes.

Create the module’s necessary files and companion material consistent with comparable workflow modules in this repository. Ensure users can discover, inspect, browse, and link the module through the existing Augx CLI and GUI flows.

## Scope and Boundaries

The requested module is static guidance. Do not add a security scanner, runtime enforcement, automated approval gate, provider integration, or new GUI feature unless repository evidence shows that such code is necessary to support the generic module flow. Linking the module must not imply that security tools were installed or run, that a review was completed, or that a system is secure or compliant.

Keep the guidance risk-based and adaptable to the consuming project’s policies. Do not invent universal approval roles, severity thresholds, security policies, legal obligations, or compliance claims. Distinguish recommended practices from requirements imposed by a project’s own policy. If the module cites an external standard or security source, verify its name and current content from an authoritative source and describe it accurately as guidance unless the source establishes a binding requirement for the consumer.

Inspect existing security and workflow modules before writing content. Reuse or link relevant focused guidance where appropriate, including modules for threat modeling, security architecture review, vulnerability management, secrets hygiene, penetration testing, and security monitoring when present. Make `secure-sdlc` an integrating lifecycle guide. Do not duplicate entire specialist workflows or make this module depend on unrelated modules unless the repository’s module conventions support that dependency.

Use synthetic examples only. Do not include credentials, real customer data, production secrets, exploitable private details, or environment-specific values.

## 1. Inspect the Repository and Preserve Existing Work

Before editing:

1. Read the applicable `AGENTS.md`, OpenSpec guidance, Beads guidance, package documentation, and relevant module authoring instructions.
2. Inspect Git status, including staged, unstaged, untracked, and relevant ignored files. Note the current branch and identify existing work that must be preserved.
3. Check whether `workflows/secure-sdlc` or a partial implementation already exists. Continue safely if it does. Do not overwrite it without first understanding its ownership and state.
4. Inspect comparable workflow modules, their `module.json` files, README structure, rules, examples, source references, and character-count conventions.
5. Trace how module discovery, search, detail views, static asset browsing, link and unlink operations, catalogs, and packaged consumers work. Begin with the existing module-system and GUI manager code, their tests, and the package verifier.
6. Inspect the current package scripts and test configuration to identify the supported commands and test levels.
7. Review relevant OpenSpec changes, specs, task records, and `.augment/coordination.json` entries so this work does not duplicate or conflict with active work.

Preserve all pre-existing staged, unstaged, untracked, and ignored user work. Do not reset, clean, stash, overwrite, or stage unrelated changes. Keep any commit limited to this task. Follow the repository’s Beads, OpenSpec, coordination, quality-gate, and landing-the-plane instructions where applicable. Use native `bd` commands for Beads mutations and never hand-edit exported issue JSONL. If shared changes prevent isolating this task safely, preserve the work and report the specific blocker rather than manipulating unrelated changes.

## 2. Design the Lifecycle Guidance

Make the module useful for a real development team, not a generic list of security slogans. For each applicable stage, explain:

- When to apply the activity and what change or risk should trigger it.
- What information to inspect, questions to ask, and relevant stakeholders or expertise to involve, while allowing the consumer to define roles.
- What decision, artifact, evidence, or follow-up should result.
- How unresolved questions, findings, accepted risk, or exceptions should be recorded and carried into the next stage.
- How to verify that a selected mitigation or security requirement is addressed.

Cover at least the following:

1. **Requirements and planning:** Identify assets, data sensitivity, users, trust assumptions, exposed capabilities, security expectations, misuse cases, and relevant consumer policies. Translate relevant security needs into observable requirements and acceptance criteria. Record assumptions and unknowns rather than silently treating them as facts.
2. **Design:** Review boundaries, data and control flows, identity and authorization, external dependencies, privileged operations, failure behavior, and proposed controls at a level proportionate to risk. Connect to threat modeling or architecture review when the change warrants deeper analysis.
3. **Implementation:** Apply relevant secure coding and data-handling guidance, validate inputs at trust boundaries, protect secrets, review dependencies and generated code where applicable, and keep security-relevant changes reviewable. Refer to existing coding standards rather than copying them wholesale.
4. **Testing and verification:** Select checks based on the change and its risks. Explain the purpose and limits of relevant unit, integration, security, dependency, configuration, browser, or manual checks when those apply. Tie findings to remediation and retesting evidence. Do not imply that one scan or test proves security.
5. **Release and deployment:** Check that the deployed artifact and configuration match the reviewed change, required security findings have a recorded disposition under the consuming project’s policy, and rollback or containment considerations are understood where relevant. Do not invent mandatory release approvals or gates.
6. **Operations and feedback:** Where useful to complete the lifecycle, explain how incidents, security findings, changes in dependencies, and operational evidence feed into remediation and future requirements or design reviews. Keep ongoing monitoring or incident response as linked specialist work where appropriate, rather than claiming this module performs it.

Show how the workflow scales down for low-risk changes and expands for changes involving sensitive data, significant authority, external exposure, important dependencies, or material uncertainty. Avoid requiring every possible security activity for every change. Make clear how exceptions and residual risk should follow the consumer’s existing decision process.

## 3. Implement the Module and Its Companion Files

Create the module under the repository’s established workflow-module location, using `secure-sdlc` as its canonical name. Match nearby modules’ conventions for naming, headings, links, tone, examples, and installation instructions. Choose a coherent set of files based on those conventions. Include, where appropriate:

- A README that explains the module’s purpose, limits, use cases, workflow, contents, related guidance, installation and Augx usage, and character count.
- A rules index and focused rules that guide users through lifecycle stages and cross-stage handoffs.
- An examples guide and at least one synthetic end-to-end example showing security work flowing from requirements through design, implementation, testing, deployment, and feedback. Include reusable templates only when they materially help teams record decisions or evidence.
- A source reference file if external sources are cited.

Keep content actionable and internally consistent. Examples must label assumptions, avoid real sensitive information, and demonstrate evidence and decisions without claiming that a completed checklist proves security. Ensure links resolve within the module or point to verified locations.

Create a valid `module.json` that follows the current schema and comparable workflow manifests. It must use the canonical module name and workflow type, provide accurate metadata, tags and optional installation steps, and declare every distributed file. Set `guiAssets` to the human-browsable module content, following repository convention and excluding the manifest itself. Calculate the required character count with the repository’s established method, including any self-inclusive content required by that convention. Keep the manifest, README count, and other maintained counts consistent.

Do not add dependencies unless repository evidence shows they are needed. Do not change the workspace version solely to add this module.

## 4. Integrate Discovery, Catalogs, and `augx gui`

Use the existing manifest-driven mechanisms. Verify that `secure-sdlc` is discoverable through the appropriate list, show, and search commands, and that `augx gui` can display its details and browse its declared README, rules, and examples. Verify module linking and unlinking through the supported flows when applicable.

Do not add a module-specific GUI branch or registry entry unless inspection and a failing behavior test demonstrate that generic manifest support is insufficient. If a generic defect must be corrected, make the smallest compatible fix and add regression coverage for it.

Update maintained inventories and metadata required by repository convention. Inspect whether this change requires updates to `modules.md`, README module totals, generated `cli/MODULES.md`, coordination data, OpenSpec specs or change artifacts, and `scripts/verify-gui-package.cjs`. Regenerate generated catalogs with the repository’s documented command rather than hand-editing them. Keep any counts and expected module identifiers synchronized.

## 5. Add Focused Tests and Verify Behavior

Use existing fixtures, scripts, test utilities, and style. Add or update focused tests that prove the new module works through the actual manifest and packaged-consumer paths. Do not add tests that merely assert source text exists when behavior can be checked.

Cover applicable cases, including:

- Successful manifest validation and discovery of the canonical module.
- Correct listing, detail display, and search using the repository’s actual CLI behavior.
- Completeness and validity of declared files and GUI assets, with the manifest excluded from browsable assets where required.
- Browsing module guidance and examples through the normal GUI path.
- Linking and unlinking while preserving consumer configuration and unrelated user files.
- Catalog and package inclusion for an installed consumer.
- Relevant malformed or missing manifest entries, files, or assets, using existing validation behavior.
- Character-count consistency and any module validation constraints.
- Regression coverage showing the new module does not break discovery, browsing, linking, or unlinking for existing modules.

Choose the lowest-cost test level that proves each behavior. Extend generic GUI or package tests with the new module where that is the established pattern. Do not introduce special-case behavior solely to make a fixture pass.

Run the narrowest relevant checks first, then broaden as useful. At minimum, inspect and run the repository’s applicable module validation, focused tests, build, lint, catalog freshness check, and installed GUI package verifier. Use the exact supported commands discovered in the repository. If a check is inapplicable, unavailable, or fails for an existing unrelated reason, record what happened and why. Report commands actually run and their actual results. Do not claim manual GUI inspection if only automated tests ran.

## 6. Acceptance Criteria

The task is complete only when all applicable criteria are met:

1. A complete `workflows/secure-sdlc` module exists and follows neighboring module conventions.
2. The guidance integrates security through requirements, design, implementation, testing, deployment, and useful feedback loops, with concrete activities, outputs, handoffs, and risk-based tailoring.
3. Guidance remains project-agnostic, distinguishes recommendations from consumer policy, avoids unsupported compliance or security claims, and uses only synthetic examples.
4. The manifest is valid, declares every distributed file and appropriate GUI assets, and has accurate synchronized character counts.
5. The module is discoverable, searchable, inspectable, browsable, and linkable through existing Augx mechanisms, including `augx gui`.
6. Required maintained catalogs, documentation, coordination, specs, and package verifier data are updated using repository conventions.
7. Focused positive, negative, edge-case, and regression tests cover material requirements and existing behavior.
8. Applicable validation passes, or any failure and unverified behavior is explicitly reported with evidence.
9. Unrelated repository work remains untouched and is not included in any task commit or push.

## 7. Prohibited Behavior

Do not:

- Invent repository files, APIs, schemas, commands, test results, or runtime behavior.
- Skip inspection or silently replace an existing partial implementation.
- Expand the task into unrelated cleanup or duplicate specialized security modules.
- Add a second GUI or module registry when the existing generic flow is sufficient.
- Claim a scan, test, checklist, or workflow proves a system secure or compliant.
- Require specific security tools, risk scales, approvers, thresholds, standards, or gates without repository or consumer-policy evidence.
- Add real credentials, customer data, private production details, or exploitable real-world examples.
- Disable, weaken, skip, or delete valid tests, lint rules, validation, security controls, or quality gates to obtain a passing result.
- Conceal failed checks, limitations, assumptions, unresolved findings, or unverified behavior.
- Use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## 8. Final Implementation Report

Finish with a concise report containing:

1. **Outcome:** What was implemented and whether each acceptance criterion is complete.
2. **Design basis:** The repository conventions followed and the reason for any generic code change.
3. **Files changed:** Each task file and its purpose. Identify any task-specific tests and docs.
4. **Lifecycle coverage:** How the module covers the requested stages and connects the handoffs.
5. **Test matrix:** Include every material requirement or risk with its test level, positive or negative path, expected result, and verification status.
6. **Verification results:** Commands run, pass or fail status, relevant failure details, and checks not run with reasons.
7. **Risks and follow-ups:** Remaining limitations, decisions that depend on consumer policy, and any genuinely out-of-scope work. Do not present unverified work as complete.
8. **Repository state:** Confirm unrelated changes were preserved, and summarize task-specific issue, OpenSpec, coordination, commit, and push status according to repository instructions.

Keep the report brief enough to review while including evidence needed to verify the outcome.