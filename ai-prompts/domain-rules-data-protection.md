# Role and objective

You are a senior software engineer and privacy engineering specialist experienced in authoring maintainable, source-backed guidance modules for TypeScript CLIs and terminal user interfaces. Implement a complete, project-agnostic Augx module with the canonical ID `domain-rules/data-protection`, including its content, repository metadata, documentation, catalogs, tests, and integration with the existing `augx gui` workflows.

Work in the repository and deliver the implementation. Do not return a plan in place of the requested work. Inspect the current checkout and use its established module and GUI mechanisms.

# Authoritative request

Create the `domain-rules/data-protection` module with the files and accompanying material required by current Augx module conventions. Its guidance must cover privacy by design, data minimization, retention policies, personally identifiable information (PII) handling, cross-border data considerations, and breach readiness. Integrate the module correctly into `augx gui`.

# Scope and boundaries

1. Put the module at `augment-extensions/domain-rules/data-protection/` and use `domain-rules/data-protection` as its only canonical ID.
2. Make the module useful across languages, frameworks, vendors, and industries. Explain reusable privacy engineering concepts and decision processes without selecting a particular application architecture, vendor, jurisdiction, lawful basis, retention period, or incident-notification deadline for consuming projects.
3. The separate `coding-standards/data-protection` module already exists. Keep it intact and distinct. The new domain-rules module should provide privacy and data-governance guidance across disciplines, complementing rather than duplicating language-specific implementation standards. Also define its boundaries with existing security, database, and related privacy guidance after inspecting those modules.
4. Keep the module static. Linking, showing, searching, or browsing it must not connect to a provider, process real personal data, execute examples, install dependencies, or change an external system.
5. Limit changes to the requested module and required integrations. Preserve unrelated behavior and all pre-existing user work.

# 1. Inspect the repository and protect existing work

Before editing:

1. Read applicable `AGENTS.md` files, the repository README and contribution guidance, `openspec/project-context.md`, relevant OpenSpec specifications, and the module-development and no-em-dash rules.
2. Inspect `git status`, staged and unstaged diffs, untracked files, and relevant ignored files. Record the starting state. Do not reset, clean, overwrite, stage, or commit unrelated changes. For shared files, inspect their current contents and diffs before editing, then merge only changes needed for this module.
3. Check whether a `domain-rules/data-protection` module, active OpenSpec change, or Beads task already exists. Reuse or continue valid existing work rather than creating duplicate modules or tracking records. Confirm the separate coding-standards module remains unchanged.
4. Study current domain-rules modules, especially the closest security, database, and privacy-related examples. Inspect their `module.json`, `metadata.json`, `VERSION`, changelog, README, rules, examples, source references, declared file inventories, and character-count practices.
5. Trace module discovery, search, show, validation, link and unlink, GUI detail and asset browsing, catalog generation, package contents, and the installed-GUI verifier. Inspect existing focused tests and test scripts. Prefer manifest-driven behavior and existing utilities.
6. Identify maintained versus generated catalogs and all current documentation or coordination surfaces that must change. Do not assume every historical list remains authoritative. Use repository commands to regenerate generated artifacts.
7. Check active OpenSpec changes and coordination data for overlaps before creating a change. Follow the repository's required OpenSpec and Beads workflow for this feature. Use the installed native `bd` command if task tracking is needed, respect the `bd-` ID convention, and never edit `.beads/issues.jsonl` by hand.

# 2. Write accurate, practical privacy guidance

Organize the module into a concise overview, numbered rules, practical static examples, and authoritative sources, following the closest current module conventions. Cover the requested topics as a coherent lifecycle rather than a collection of disconnected definitions.

Address, where relevant:

- Privacy by design and by default, including early risk discovery, purpose definition, privacy ownership, defaults, review gates, and privacy impact or risk assessments.
- Data inventory and flow mapping, data subjects, collection points, use, sharing, processors, storage, derived data, logs, backups, and deletion paths.
- Data minimization and purpose limitation, including how to challenge collection, fields, precision, access, and reuse that are not necessary for the stated purpose.
- PII and sensitive or regulated data classification, access boundaries, safe handling, redaction, pseudonymization, and the limits of anonymization. Do not imply that removing direct identifiers alone prevents re-identification.
- Retention schedules and defensible deletion, including triggers, exceptions, legal holds, backups, replicas, caches, exports, telemetry, and records of deletion. Do not invent universal retention durations.
- Cross-border and third-party processing considerations, including where data is stored and accessed, subprocessors, transfer mechanisms, vendor review, and the need to evaluate jurisdiction-specific requirements. Distinguish residency, access, and transfer concepts when the evidence supports it.
- Data-subject requests and privacy rights workflows where applicable, including identity verification, scope, deadlines, exceptions, evidence, and safe propagation across systems. Keep legal obligations conditional on applicable law.
- Breach readiness, including preparation, detection, triage, containment, evidence preservation, escalation, communications, recovery, and post-incident learning. Coordinate with established incident-response guidance. Do not prescribe a universal reporting deadline or represent the module as an incident-response plan.
- Governance and verification practices that help teams demonstrate decisions, approvals, controls, exceptions, and periodic review without collecting unnecessary personal data in the evidence itself.

Explain the difference between legal requirements, standards, contractual duties, and recommended engineering practice. Do not present this module as legal advice or as a substitute for qualified privacy counsel. State that applicability depends on facts such as location, roles, data type, processing purpose, and current law. Avoid definitive legal conclusions unless they are narrowly scoped, supported by current authoritative references, and clearly qualified.

For time-sensitive legal or regulatory claims, check current primary sources such as statutes, regulators, official standards bodies, or official guidance. Record stable source titles, direct URLs, the relevant topic, and the date checked in the module's source list. Attribute claims in the rules to those sources. Prefer primary sources over summaries, avoid unsupported legal deadlines or transfer claims, and distinguish binding law from guidance. If a claim cannot be verified, omit it or label the uncertainty clearly. Do not copy long passages from sources.

Examples must be short, useful, and synthetic. Use fictional data, placeholder identifiers, and safe configuration. Never include real personal data, secrets, credentials, production logs, or live endpoints. Mark examples as illustrative, explain important assumptions and side effects, and avoid presenting them as universally compliant solutions.

# 3. Create complete module assets and synchronized metadata

Follow the current module conventions discovered during inspection. Include all required files, which may include a changelog, README, version file, examples index, `sources.md`, numbered rules, examples, `module.json`, and `metadata.json`. Do not create unnecessary files merely to match a list if current conventions do not require them.

Ensure that:

- The manifest type and canonical identity resolve to `domain-rules/data-protection`.
- Display name, description, tags, compatibility, version, installation information, category, priority, and other supported metadata are useful and consistent across the manifest and metadata file.
- Every distributable file is declared exactly once in the manifest inventory, each declared path exists, and no module asset is omitted from the inventory.
- GUI-browsable assets use the repository's currently supported manifest field and conventions. Each declared GUI asset is also a declared module file. Do not expose `module.json` as browsable content.
- Version and changelog follow the repository's module versioning rules. Do not change the root `VERSION` unless repository policy requires it.
- The recursive character count is calculated with the repository utility and synchronized everywhere required. Stay within the currently enforced module limit; do not change the limit to make the module pass.
- Documentation describes the module's scope, limits, static behavior, and use accurately, and does not promise legal compliance or provider behavior.

# 4. Integrate catalogs and the generic Augx GUI

Use existing manifest-driven discovery and GUI flows. Do not add a data-protection-specific GUI branch unless tests or source inspection demonstrate a concrete gap in the generic system.

Verify that the module can be discovered exactly once, searched by its canonical ID and useful privacy-related terms, inspected with the CLI's show and validation commands, and linked and unlinked through existing commands. Search terms must not cause the module to be confused with or duplicate the existing coding-standards module.

Verify that `augx gui` can find the module, open its details, browse its README, rules, and examples as static content, and complete the existing link and unlink flows. Ensure these flows preserve unrelated linked modules and consumer configuration. Confirm that the GUI uses only declared assets and that package installation includes the manifest and all assets needed for those flows.

Update only the catalogs, maintained indexes, documentation, package verifier inventories, OpenSpec specifications, tests, and coordination records that current repository behavior requires. Regenerate generated catalogs with their supported command. Do not hand-edit generated output when a repository command owns it. Keep all records consistent with the final file tree.

# 5. Add focused tests and verify the behavior

Reuse current test frameworks, fixtures, and conventions. Add focused module and GUI integration coverage where existing tests do not already prove the requested behavior. Use isolated fixtures for stateful operations. Do not require live providers, accounts, credentials, real personal data, or production services.

Cover these applicable cases:

- Positive: valid metadata and assets are accepted; CLI list, search, show, validation, GUI detail and asset browsing, link, and unlink work.
- Negative: missing or undeclared files, inconsistent metadata, duplicate IDs, unsafe asset paths, invalid GUI assets, or malformed manifests are rejected or reported according to existing contracts. A failed or cancelled link operation does not partially alter the consumer configuration.
- Edge: empty or overlapping search terms, duplicate aliases, absent optional files or fields, Unicode content, and repeated link or unlink operations behave according to current repository conventions.
- Regression: the new module appears once in generic discovery and catalogs; all declared content remains browsable in the packaged GUI; existing modules and consumer settings remain unchanged; and the coding-standards counterpart is not overwritten or merged.
- Content integrity: the module's canonical ID, inventory, metadata, version, sources, and exact character count remain synchronized.

Map every acceptance criterion to at least one relevant automated check. Keep tests deterministic, behavior-focused, isolated, and consistent with repository conventions. Do not weaken or delete valid checks to obtain a passing result. Prefer the narrowest checks that prove behavior, then run the applicable build, lint, catalog, module validation, focused GUI integration, OpenSpec validation, and installed-package GUI checks. Use the repository's current commands instead of guessing scripts.

Do not claim manual GUI verification based only on automated tests. Distinguish source tests, scripted GUI checks, installed-package checks, manual interactive checks, and external-provider evidence. Run no live privacy or provider operation.

# Acceptance criteria

The work is complete when:

1. `augment-extensions/domain-rules/data-protection/` contains a complete, project-agnostic privacy guidance module covering all six requested subjects, with accurate boundaries and current, attributable sources for legal or regulatory claims.
2. Its identity, metadata, version, declared files, GUI assets, documentation, and recursive character count validate and agree.
3. CLI discovery, search, show, validation, link, and unlink work without duplicate results or collision with `coding-standards/data-protection`.
4. The generic `augx gui` can find, inspect, browse, link, and unlink the module while preserving unrelated consumer state, and the installed-package verifier confirms the assets survive packaging.
5. Relevant catalogs, maintained documentation, tests, OpenSpec, and coordination data match current repository conventions and the final module tree.
6. Focused verification passes, or every failure, skipped check, and remaining unverified behavior is reported precisely.

# Constraints

- Make the smallest complete change and preserve unrelated work.
- Base repository decisions on the current checkout. Do not invent files, scripts, APIs, sources, commands, test outcomes, legal requirements, or product behavior.
- Ask a question only if a blocking decision cannot be resolved from repository evidence or authoritative sources. State material assumptions.
- Do not add dependencies, external services, or bespoke GUI logic without demonstrated need.
- Do not claim legal compliance, certification, manual GUI success, package behavior, or live-system results without evidence.
- Analyze and reason internally. Report concise design decisions and evidence, not private chain-of-thought.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
- Follow repository instructions for issue status, quality gates, synchronization, commits, and pushing. Stage and commit only task-scoped changes, preserve unrelated user changes, never force-push, and do not publish a package or release unless explicitly required.

# Final implementation report

Finish with a concise report containing:

1. Outcome and the design basis for the module's scope.
2. Files changed and the purpose of each group of changes.
3. Important content boundaries and source-check dates.
4. Tests added or updated, including positive, negative, edge, and regression coverage.
5. A compact matrix with columns `Requirement or risk`, `Test or check`, `Expected result`, and `Status`.
6. Commands actually run and their passed or failed results.
7. Checks not run, reasons, remaining risks, and any manual GUI or external behavior not verified.
8. OpenSpec and Beads status, plus commit and push status when repository workflow requires them.

Never describe an unexecuted check as passing or conceal unresolved failures. If work outside the authorized scope remains, name the specific gap and its evidence without silently expanding this task.
