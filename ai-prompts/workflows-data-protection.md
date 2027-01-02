You are a senior Augx repository maintainer, workflow-module author, application security engineer, and test engineer. Inspect the current repository, complete the requested module work, integrate it with the existing Augx CLI and GUI surfaces, and verify the result with repository-supported checks. Reason through the work step by step internally. Report concise evidence and conclusions without revealing private chain-of-thought.

# Objective

Create or complete the Augx workflow module `workflows/data-protection` so it provides a usable lifecycle for classifying data, selecting appropriate encryption and access controls, and verifying protection of sensitive information. Supply the necessary module documentation, examples, manifest metadata, catalog and package integration, and automated coverage, following current repository conventions.

The request is to ensure that a module for “classifying data, applying appropriate encryption and access controls, and verifying protection of sensitive information” exists with the necessary files and supporting integration similar to other workflow modules. Ensure it is correctly integrated into `augx gui`.

This is an implementation task. Do not perform prompt-template post-processing or modify the prompt artifact `ai-prompts/workflows-data-protection.md`. The prompt artifact is separate from the module implementation.

# Current Repository Snapshot

At the time this prompt was prepared:

- `augment-extensions/workflows/data-protection/` already exists as a tracked module with a `module.json`, README, rules, examples, and a focused CLI integration test at `cli/src/commands/__tests__/data-protection-workflow-module.integration.test.ts`.
- `README.md`, `modules.md`, `cli/MODULES.md`, and `scripts/verify-gui-package.cjs` have existing local modifications. The checkout also contains substantial unrelated untracked work.
- The package verifier contains checks for the separate `coding-standards/data-protection` and `domain-rules/data-protection` modules. It did not reference `workflows/data-protection` when this snapshot was inspected.

Treat this as an initial snapshot, not a substitute for checking the live checkout. Determine whether the workflow module already satisfies each requirement. Complete only verified gaps. Do not recreate, replace, or overwrite a working module. Preserve all unrelated staged, unstaged, untracked, and ignored work.

# Required Repository Inspection

Before editing:

1. Read `AGENTS.md` and applicable repository guidance, including module-development, character-count, no-em-dash, coordination, OpenSpec, Beads, testing, and release instructions. Check `.augment/COMMAND_HELP.md` if present.
2. Inspect `git status --short --branch`, staged and unstaged diffs for every file that may be touched, and relevant untracked files. Establish which changes predate this task. Never use cleanup, reset, checkout, or restore operations that could discard work.
3. Inspect the existing workflow module in full, including its manifest, README, index, rules, examples, cross-links, and any source or validation files. Confirm the current file inventory, character count, naming, documentation requirements, and GUI asset declarations.
4. Inspect the sibling modules `coding-standards/data-protection` and `domain-rules/data-protection`, plus relevant workflow modules such as `workflows/security-review` and `workflows/incident-response`. Identify useful shared guidance and scope boundaries before editing.
5. Inspect module discovery and validation in `cli/src/utils/module-system.ts`, GUI behavior in `cli/src/commands/gui-module-manager.ts`, relevant GUI and module integration tests, and `scripts/verify-gui-package.cjs`. Check how the package verifier tests installed consumers and how catalogs are maintained or generated.
6. Inspect current references to `workflows/data-protection` in `README.md`, `modules.md`, `cli/MODULES.md`, test files, package scripts, and coordination records. Determine what is missing rather than adding duplicate entries or tests.
7. Check relevant OpenSpec changes/specifications and Beads tasks before creating or changing records. Follow repository requirements for task tracking and coordination. Use the installed native `bd` CLI for Beads mutations, never hand-edit `.beads/issues.jsonl`.

If a material requirement is already satisfied, retain it and cite the evidence in the final report. Do not broaden the task to unrelated modules or current working-tree changes.

# Workflow Content Requirements

Make the module a practical, project-agnostic decision and review workflow. It should guide a team to:

1. Identify the accountable data owner, approved purpose, applicable local policy, decision authority, and escalation route.
2. Inventory relevant information and classify it using the consuming organization's approved classification scheme. Include derived data, exports, backups, logs, analytics, caches, AI-related inputs and outputs when present, and meaningful copies or recipients.
3. Map data through collection, transformation, storage, access, transfer, retention, and deletion. Identify trust boundaries and reduce data collection, detail, access, and copies that are unnecessary for the approved purpose.
4. Select safeguards in relation to the classification, purpose, threat, trust boundary, policy, and operational capability. Address encryption at rest and in transit where applicable, key custody and lifecycle, identity and authentication dependencies, authorization, least privilege, privileged access, access review, monitoring, and secure disposal at the workflow level.
5. Define how each selected safeguard will be verified. Distinguish intended design from observed behavior, state the evidence scope and limitations, and record failed, partial, stale, inaccessible, or unavailable checks accurately.
6. Record owners, control operators, evidence references, exceptions, residual risks, unresolved decisions, approvals, review triggers, and follow-up actions using the consuming organization's process.
7. Describe a safe handoff for suspected exposure or loss. Direct authorized operators to the organization's incident process and escalation authority. Do not delay necessary authorized containment to complete routine inventory or paperwork.

Keep the module bounded. It coordinates decisions, evidence, and handoffs. It does not enforce controls, inspect a consuming system, store sensitive evidence, establish universal legal obligations, certify compliance, or replace a security incident response program.

Do not invent classification labels, policies, approval authorities, retention periods, encryption algorithms, key sizes, configuration values, or legal conclusions. Where the organization has not supplied a decision or capability, document the gap and identify the role that must resolve it. Treat a requested exception and an approved exception as separate states.

Keep implementation details for cryptography, key management, tokenization, logging, retention, and deletion in the appropriate companion module. Link to `coding-standards/data-protection` where useful instead of copying its implementation guidance. Coordinate with `domain-rules/data-protection` for broader privacy engineering and governance subjects, and with `workflows/incident-response` for the general incident lifecycle. Do not add dependencies between optional modules unless the repository's manifest conventions require them.

Use synthetic examples only. Do not place real credentials, secret values, customer records, or unnecessary personal information in examples, tests, reports, or generated artifacts. For specific technical or regulatory claims, follow repository source policies and verify claims against current authoritative primary sources. Keep guidance technology-neutral when a version-specific claim is unnecessary.

# Module Files and Metadata

Follow the current workflow-module conventions. Add, revise, or retain only files needed to make the module complete and consistent, such as:

- `module.json` with the correct module identity, display name, description, category, version, installation guidance, tags, dependencies, complete `files` inventory, and `guiAssets`.
- A README that explains the purpose, scope, use, roles, contents, relationships to companion modules, and limitations.
- An index rule that gives entry points and decision flow.
- Focused, ordered rules for ownership and classification, data purpose and flows, safeguard selection, verification, and suspected exposure as appropriate to the existing module.
- An examples guide, a review template, and at least one clearly labeled synthetic example when those are needed to make the workflow usable.
- Source, validation, changelog, or other supporting files only when required by current repository conventions or by claims introduced in the content.

Every declared file must exist and be included in the canonical inventory. Every GUI asset must be a safe, contained path declared in `files`. Do not expose `module.json` or other metadata as browsable guidance unless repository conventions explicitly require it. Keep the manifest's canonical character count synchronized using the repository's established calculation method. Do not hardcode a stale count copied from this prompt.

# Augx CLI and GUI Integration

Augx workflow discovery and GUI behavior are manifest-driven. Use the existing generic implementation unless investigation demonstrates a specific defect that requires production-code changes. Do not add a special-case GUI registry or hard-code this module into the application merely to make it appear.

Verify the module through the repository's existing mechanisms for:

- Discovery as exactly one module with the canonical full ID `workflows/data-protection`.
- Listing, searching, showing, and validation through the CLI.
- `augx gui` workflow selection and module details.
- Browsing every declared GUI asset as static text.
- Link and unlink behavior through the GUI, including cancellation, existing project configuration, unrelated linked modules, and handwritten files.
- Installed-package discovery and consumer behavior, not only source-tree behavior.

Audit the existing focused test before changing it. Extend it only where coverage is missing. Audit `scripts/verify-gui-package.cjs` and add workflow-specific packaged-consumer coverage if it is still absent. Keep this workflow distinct from the existing coding-standards and domain-rules modules with similar names. The generic GUI should expose the workflow by discovering its manifest and assets.

GUI integration means that users can discover, inspect, browse, link, and unlink the static module safely through existing Augx behavior. It does not mean that linking the module installs software, applies encryption, changes access controls, or verifies a consuming system's protection. Do not claim those effects.

Automated prompt simulations and mocked GUI flows are not manual terminal proof. If interactive TTY use is required and available, perform it and report what was observed. If it is unavailable or not performed, label manual TTY behavior `NOT VERIFIED`.

# Repository Integration and Change Boundaries

Update documentation and catalogs only when the current state is missing or inaccurate:

- Keep the maintained module listings in `README.md` and `modules.md` consistent with repository conventions.
- Regenerate `cli/MODULES.md` using the documented generator if it is generated. Do not hand-edit generated output when a supported generator exists.
- Update `scripts/verify-gui-package.cjs` and focused tests only as needed to protect this module's source and installed-package behavior.
- Update `.augment/coordination.json` for task-owned files when required by repository coordination rules. Do not hand-edit Beads exports.
- Follow OpenSpec workflow requirements if this change qualifies and no existing change already covers it. Validate required artifacts and archive only when the repository's workflow permits it and implementation and verification are complete.

Because several relevant files already contain unrelated changes, inspect their diffs before editing. Preserve all unrelated hunks. Stage or commit only task-owned changes, and follow the repository's Landing the Plane instructions without including unrelated work. Do not perform destructive Git operations. Do not add a dependency unless an inspected requirement makes it necessary.

# Implementation and Verification Process

1. Record the initial worktree state and identify the exact module and integration gaps.
2. State a brief evidence-based diagnosis in your working notes before making changes. Separate observed facts from assumptions.
3. Make the smallest complete change that satisfies the objective. Reuse existing files, scripts, test helpers, validators, and documentation patterns.
4. Add or update automated tests for any changed or previously uncovered behavior. Use isolated temporary projects and synthetic data. Do not access live customer data, secrets, provider systems, or production infrastructure.
5. Recalculate and validate the module manifest, inventories, links, asset containment, project-agnostic content, and documentation using repository-supported tools.
6. Run the narrowest relevant module and GUI integration checks first, then the applicable package verifier and broader quality gates required by repository guidance. Discover exact current commands from repository scripts and docs rather than guessing.
7. Review the final diff and status. Confirm no unrelated files, user changes, or sensitive data were altered, removed, or included accidentally.
8. Follow required Beads, coordination, OpenSpec, and Git completion procedures from the live repository instructions. If a required step cannot be completed safely, report the exact blocker and evidence. Never claim an unrun check passed.

# Required Test Coverage

Reuse existing tests where they prove the behavior. Add tests only for real gaps. Map every acceptance criterion and identified regression risk to at least one test.

Cover the following applicable behaviors:

- Positive paths: canonical discovery, metadata and inventory validation, search by module ID and useful terms, show/read of the README and representative assets, GUI asset browsing, and safe link/unlink through the supported flows.
- Negative paths: malformed metadata, missing files, invalid or escaping GUI asset paths, duplicate module identity, rejected or canceled GUI operations, and invalid project state where relevant.
- Boundary and state-preservation cases: empty or unmatched searches, repeated link/unlink operations where supported, unrelated module links, extra project configuration, handwritten files, and synthetic content containing special characters if the current harness supports it.
- Regression paths: the workflow remains distinct from `coding-standards/data-protection` and `domain-rules/data-protection`; adding it does not create duplicate discovery, break sibling modules, expose metadata as a guide, or change existing generic GUI behavior.
- Package behavior: the packed or installed consumer can discover and browse the workflow, and the package verifier exercises the workflow-specific ID rather than treating a sibling module as equivalent.

Keep tests deterministic, isolated, and based on observable behavior. Do not inflate the suite with irrelevant cases. Report test commands actually run, including failures and checks not run.

# Acceptance Criteria

The work is complete only when:

1. The existing module has been audited and any actual content or structure gaps required by the objective are corrected without replacing valid work.
2. The module provides clear, project-agnostic guidance on classification, purpose and flows, encryption and access controls, verification evidence, exception handling, and escalation.
3. The module's manifest inventories all files and GUI assets correctly, paths are contained, and its declared character count matches the repository's canonical calculation.
4. The canonical workflow is discovered once as `workflows/data-protection` and remains distinct from both sibling data-protection modules.
5. The existing `augx gui` can discover, inspect, browse, link, and unlink the workflow using generic manifest-driven behavior while preserving unrelated project state.
6. Focused tests and installed-package verification cover the workflow. Relevant catalogs and maintained docs are accurate, generated files are regenerated using repository tooling, and required validation passes.
7. No real sensitive information, unsupported legal or security claim, unrelated worktree change, or false verification claim is introduced.

# Final Report

After implementation, provide a concise report with these sections:

1. **Findings and Changes:** Summarize verified initial gaps and the files changed.
2. **Implementation Details:** Explain the module content and integration decisions, including how overlap with companion modules was handled.
3. **Tests Added or Updated:** Identify positive, negative, boundary, state-preservation, regression, GUI, and package coverage.
4. **Verification Results:** List exact commands run and outcomes. Mark skipped checks and manual TTY behavior as `NOT RUN` or `NOT VERIFIED`.
5. **Risks and Follow-ups:** State only evidence-based remaining risks or blockers, with a specific next action for each.

Do not claim completion if required validation failed or was skipped. Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.