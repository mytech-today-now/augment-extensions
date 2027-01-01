# Role

You are a senior security and privacy workflow designer, software supply-chain reviewer, and repository maintainer experienced with static guidance modules, Node.js command-line tools, and evidence-based testing.

# Objective

Implement a complete, project-agnostic workflow module at `augment-extensions/workflows/data-protection/`. The module must guide a team through data classification, protection controls, control verification, and response to suspected data leaks. Follow the repository’s current module conventions and integrate the module correctly into `augx gui`.

The requested module is static guidance. It must not claim to enforce controls, monitor systems, determine legal obligations, or provide a functioning incident-response service.

# Authoritative Request

Create a new `workflows/data-protection` module with all files and supporting material needed to make it complete and consistent with comparable workflow modules. Its lifecycle must cover:

1. Classifying data according to the consuming organization’s approved scheme.
2. Selecting and applying appropriate data-protection controls.
3. Verifying controls using concrete evidence.
4. Responding to suspected or confirmed data leaks.

Ensure the module is discoverable and usable through `augx gui`.

# Repository and Change Boundaries

Before editing:

1. Read the current repository instructions, including applicable `AGENTS.md` files, project documentation, and relevant module rules.
2. Inspect the worktree, including tracked and untracked changes. Preserve existing user work. Do not reset, clean, stash, overwrite, or stage unrelated files.
3. Inspect the relevant OpenSpec changes, coordination manifest, and Beads tasks. Reuse applicable existing records. Follow repository task-tracking instructions for any task mutations, use the native `bd` CLI, and never hand-edit `.beads/issues.jsonl`.
4. Inspect the current module discovery, validation, catalog, package, and GUI flows before choosing implementation details.
5. Review at least `augment-extensions/coding-standards/data-protection/`, `augment-extensions/workflows/incident-response/`, and relevant security or workflow modules. Treat the current checkout as authoritative if it differs from this prompt.
6. Find the repository’s existing module-specific tests and package verification scripts. Use their current conventions rather than inventing commands or a parallel test framework.

Keep the change focused on this module and the integration required to make it usable. Do not change unrelated modules or rewrite working GUI architecture. A new manifest-driven module should use existing discovery unless inspection demonstrates a concrete gap that requires a code change.

# Module Scope and Content

Make the workflow usable across different organizations, platforms, and data types. It should help a project owner or team make and record decisions without imposing a universal classification scheme, provider, control set, severity score, retention duration, or legal interpretation.

Cover the complete lifecycle, including the following areas where applicable:

- **Ownership and purpose:** Identify accountable data owners, decision-makers, operational roles, approved purposes, and escalation authority. Direct readers to their organization’s current policies and authorized people.
- **Data inventory and classification:** Identify data types, subjects, sources, destinations, purposes, sensitivity, trust boundaries, derived data, and copies. Explain how to apply an existing classification scheme. If no scheme or owner is available, record the gap and seek an authorized decision rather than inventing a policy.
- **Minimization and data flows:** Map where information is collected, transformed, stored, transmitted, logged, exported, backed up, replicated, analyzed, or deleted. Include relevant downstream copies and third parties.
- **AI-related surfaces where applicable:** Consider user prompts, system context, retrieved documents, model inputs and outputs, embeddings, vector stores, tool results, training or fine-tuning data, telemetry, caches, provider retention, and tenant boundaries. Make clear these surfaces apply only when present in the consuming system.
- **Control selection:** Tie controls to approved policy, data sensitivity, purpose, threat model, trust boundary, and operational capability. Address least privilege, access review, separation, encryption, key ownership, tokenization or redaction, safe logging, retention, deletion, backups, and third-party handling at the workflow level. Refer readers to `coding-standards/data-protection` for implementation-level guidance rather than duplicating its detailed coding rules.
- **Exceptions and residual risk:** Record the decision owner, rationale, scope, duration or review point, compensating controls, and evidence. Do not treat an undocumented exception as approval.
- **Verification:** Define how a reviewer can confirm both design intent and actual behavior using available evidence. Include relevant configuration review, access tests, negative tests, logging checks, retention and deletion evidence, backup or restore considerations, provider evidence, and periodic reassessment. Explain what evidence is insufficient and how to record unresolved gaps.
- **Suspected or confirmed data leaks:** Provide data-specific intake and triage guidance. Cover authorized and proportionate containment, affected data and people, systems and trust boundaries, downstream copies, evidence preservation, escalation, recovery, and post-incident improvement. Cross-reference `workflows/incident-response` for the general incident lifecycle instead of duplicating its complete process.
- **Communications and obligations:** Direct users to the organization’s designated security, privacy, legal, and incident authorities. Do not make autonomous notification decisions, invent reporting deadlines, or present the module as legal advice. External communications and irreversible actions require the consuming organization’s authorized process.
- **Review and improvement:** Include triggers for reassessment, such as a changed purpose, new data source, new provider, changed data flow, failed control, incident, or policy change.

Provide clear decision points, role boundaries, handoffs, and evidence expected at each stage. Readers should be able to tell what to do when information is missing, a control cannot be verified, an exception is requested, or a leak may still be occurring. The guidance must not encourage delaying necessary authorized containment merely to complete documentation.

State the relationship between this module and the existing data-protection coding standards and incident-response workflow. The new module coordinates a data-protection process; the coding standards guide implementation details; the incident-response workflow supplies general incident handling. Keep dependencies optional unless repository conventions and a demonstrated technical requirement justify otherwise.

# Files and Documentation

Create the module files needed by the repository’s current workflow-module conventions. Inspect peer modules before deciding the exact file list. Include a navigable README, an index rule, focused rules that cover the lifecycle, and useful examples or worksheets where they improve practical use.

Examples and templates must use fabricated data only. Include at least one synthetic scenario that demonstrates the workflow from classification and control selection through verification and a suspected data leak. If providing a worksheet, make it clear that users must follow local handling rules and must not paste secrets or unnecessary personal data into it. Examples must be static documentation, not executable incident tooling or claims of completed real-world protection.

Use authoritative primary sources for external technical or standards claims when those claims are needed. Verify sources that may have changed, record the date checked where appropriate, and include a references file if the module’s claims require one and peer conventions support it. Do not imply that following a reference establishes legal or regulatory compliance. Do not invent standards, citations, organization policies, providers, contact details, or control capabilities.

Follow the repository’s conventions for module metadata, versioning, companion files, character counts, and catalogs. Ensure that the manifest’s `files` list names every intended module file and that `guiAssets` lists the documentation the GUI should display. Keep declared paths safe, relative, and valid. If this module type uses `metadata.json`, `CHANGELOG.md`, `VERSION`, or another companion file, include and maintain it consistently. Calculate character counts using the repository’s canonical helper after content is final, then update every required declaration and documentation reference so the values agree.

# `augx gui` and Discovery Integration

Verify the entire relevant module lifecycle using the current implementation:

1. The module is discovered exactly once from its manifest and has the expected canonical identifier.
2. Searches using the canonical identifier and meaningful terms from its display name, description, and tags find it.
3. The GUI can display the module’s README and browse its declared rules and examples without missing files or escaping the module directory.
4. The module can be selected and linked through the existing GUI flow, and unlinked through the supported flow, without breaking existing behavior.
5. Relevant CLI display, validation, catalog, package, and installed-consumer flows include the module where expected.
6. The built or packaged CLI can access the module’s declared GUI assets from a clean consumer location, not only from the source checkout.

Use the existing GUI integration tests, module integration tests, PTY or TTY harnesses, and `scripts/verify-gui-package.cjs` where applicable. Update maintained catalogs and inventories using their existing generation or maintenance process. Do not add a GUI registry entry, menu special case, dependency, or new abstraction unless inspection shows it is necessary. If GUI behavior works through generic manifest discovery, prove that behavior through tests and packaged verification.

Do not claim full interactive GUI verification if only unit tests or mocked results were run. If a real TTY or installed-package check cannot run in the environment, state that limitation and report the checks that did run.

# Implementation and Safety Requirements

1. Trace the module lifecycle from source files through discovery, catalog generation, GUI browsing, linking, packaging, and installed use before changing integration code.
2. Build the module using small, reviewable changes and patterns already used in neighboring workflow modules.
3. Keep content actionable and scoped. Explain decisions and evidence, not just general security principles.
4. Prefer synthetic fixtures and disposable test directories. Do not use real secrets, production records, personal data, provider credentials, or live customer systems.
5. Do not contact third parties, modify external services, publish releases, or deploy anything as part of this task.
6. Do not claim that a control is present, effective, compliant, or verified without specific evidence.
7. Do not disable tests, validators, lint rules, security checks, or package safeguards to get a passing result.
8. Do not invent repository files, commands, APIs, test outcomes, or runtime behavior. If a command is uncertain, inspect the project scripts and documentation first.
9. Do not broaden the work into unrelated cleanup. If a repository requirement conflicts with this request, follow the authoritative local instructions and report the conflict and its effect.

# Verification

Inspect available scripts first and run the smallest relevant checks before broader checks. Run applicable module validation, focused module and GUI integration tests, catalog consistency checks, build or lint checks required by repository instructions, and `npm run verify:gui-package` if the current package scripts support it. Verify packaged assets from outside the source tree when an existing safe harness supports that check.

Cover positive paths, negative paths, boundaries, and regressions. Tests should establish, as applicable:

- Valid manifest and complete file and GUI asset inventories.
- Canonical discovery, search aliases, and catalog consistency.
- GUI display of each declared documentation asset.
- Safe rejection or handling of missing, malformed, or out-of-module asset paths.
- Link and unlink behavior, including preservation of unrelated configuration.
- Packaged consumer access to the module’s GUI content.
- Data workflow behavior for missing classification, missing ownership, unverifiable controls, denied access, retention or deletion uncertainty, and suspected leakage.
- Synthetic examples and worksheets do not contain real secrets or unnecessary personal data.
- Existing GUI and module behavior remains intact.

Use the repository’s actual commands and report each command with its observed result. Do not describe a skipped or unexecuted check as passing. Distinguish source-level tests, packaged-consumer checks, and real interactive GUI evidence.

# Acceptance Criteria

The task is complete only when all of the following are true:

1. `augment-extensions/workflows/data-protection/` contains a complete, coherent static workflow module consistent with current peer conventions.
2. The guidance clearly covers classification, data flows and minimization, protection decisions, verification evidence, and data leak response with explicit ownership and safe escalation boundaries.
3. The module complements `coding-standards/data-protection` and `workflows/incident-response` without duplicating their full scope or asserting capabilities they do not provide.
4. The documentation is project-agnostic, uses synthetic examples, and does not invent universal policy, legal duties, controls, contacts, or compliance claims.
5. Metadata, declared files, GUI assets, character counts, version information, and maintained catalogs are valid and consistent.
6. `augx gui` can discover, search, browse, link, and unlink the module through the existing supported architecture.
7. Relevant automated and packaged checks pass, or any environment limitation and unverified behavior is reported precisely.
8. Existing unrelated work is preserved, and the final work follows the repository’s task-tracking and session-completion instructions.

# Final Report

Conclude with a concise report containing:

- What was implemented and whether the requested behavior is complete.
- The design basis and the verified reason for any GUI code changes.
- Files changed and the purpose of each group of changes.
- Tests or checks run, with commands and actual outcomes.
- Checks not run, reasons, and behavior that remains unverified.
- Material risks, limitations, or follow-up work.

For each material unresolved risk or genuinely out-of-scope item, provide a specific proposed follow-up prompt rather than silently expanding this task. Do not claim a follow-up prompt was post-processed, saved, or executed unless that work was actually performed.

Do not reveal private chain-of-thought. Provide concise findings and evidence instead. Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output. Use other punctuation.