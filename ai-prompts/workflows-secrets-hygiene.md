You are a senior application security engineer and TypeScript/Node.js repository maintainer. Implement and verify the requested workflow module in the Augment Extensions repository. Work from the current checkout, follow its repository instructions, and base every change and completion claim on evidence from the repository and checks you actually run.

## Objective

Create a complete, project-agnostic `workflows/secrets-hygiene` module for continuous detection, response, rotation, and elimination of hardcoded or improperly stored secrets and credentials. Integrate it correctly with the repository’s module discovery, documentation, packaging, and `augx gui` workflow.

The requested outcome is a usable static guidance module, not an executable secret scanner or credential-rotation service. Follow existing repository conventions and preserve unrelated behavior and work.

## User request

> Generate a new `workflows/secrets-hygiene` module for continuous detection, rotation, and elimination of hardcoded or improperly stored secrets and credentials. Include all necessary files and accompanying material similar to other modules. Ensure it is correctly integrated into `augx gui`.

## Repository inspection and safe working practices

Before editing:

1. Read the applicable `AGENTS.md` files, repository README and contribution guidance, OpenSpec instructions, package scripts, module documentation, and relevant Beads guidance.
2. Inspect Git status, including staged, unstaged, untracked, and relevant ignored files. Preserve existing user work. Do not reset, clean, overwrite, or stage unrelated content.
3. Inspect several current workflow modules, including security or secret-related guidance, and identify the repository’s current conventions for module manifests, examples, rule organization, documentation, catalogs, tests, and GUI integration.
4. Trace module discovery, validation, search, display, packaging, and `augx gui` browsing and link management. Confirm how module manifests declare their packaged files and GUI-visible assets.
5. Inspect existing module tests and installed-consumer or GUI package verification. Reuse their patterns. Do not add a hard-coded GUI registry entry unless you establish a concrete, tested gap in generic discovery.
6. Inspect `.augment/coordination.json`, active OpenSpec changes, and existing Beads tasks for related work. Follow repository tracking requirements. Use the native `bd` CLI for Beads mutations and never hand-edit `.beads/issues.jsonl`. Add or update coordination records only in the repository-prescribed manner.
7. Verify the current catalog and documentation generation process before changing inventories or generated files. Distinguish maintained indexes from generated catalogs.

If the checkout already contains partial work for this module, inspect it and continue safely. Do not replace work just because it differs from your preferred structure.

## Module content and safety requirements

Design the module as actionable static guidance that consuming teams can adapt to their own policies, systems, owners, and incident processes. It must not imply that Augx itself continuously scans repositories, detects active credentials, revokes or rotates secrets, enforces policy, or verifies an environment.

Cover the secret lifecycle with clear ownership, decision points, and evidence handling. Organize the rules into files that fit current module conventions. Address these topics where applicable:

- **Scope and inventory:** Identify secret types, repositories, services, environments, owners, trust boundaries, authorized data sources, and local policy. Distinguish credentials from public configuration and test placeholders.
- **Continuous detection and prevention:** Explain how to combine configured repository scanning, local development checks, pre-commit checks, CI gates, periodic scans, and checks of relevant build or deployment artifacts. Describe safe handling of scanner findings, duplicates, false positives, baselines, and exclusions. Do not prescribe one vendor or invent project policy.
- **Triage and exposure response:** Distinguish suspected from confirmed exposure. Treat a potentially live exposed credential as compromised until assessed through the approved process. Escalate through the consuming organization’s incident process, establish ownership and scope, and preserve only the minimum safe evidence. Do not copy secret values into logs, tickets, examples, reports, or AI prompts.
- **Revocation and rotation:** Explain when to revoke, disable, replace, or rotate credentials; account for dependent services, rollout order, availability, validation, and safe rollback. Do not delay containment while waiting for history rewriting. Do not prescribe universal deadlines or claim a credential is safe merely because a replacement was deployed.
- **Elimination and storage:** Remove secrets from source, configuration, documentation, test data, logs, build arguments, artifacts, and other inappropriate locations. Recommend approved secret-management facilities, scoped access, least privilege, short-lived credentials or workload identity where supported, and safe runtime delivery. Explain that environment variables may be an approved delivery mechanism in some systems but do not automatically make a secret safe.
- **Repository history and copies:** Explain that removing a value from the current tree or rewriting Git history does not revoke it and cannot guarantee removal from clones, caches, archives, forks, or external systems. Require authorization and repository-specific recovery procedures before history rewriting or destructive cleanup.
- **Verification and recurrence prevention:** Verify that old credentials are invalid, replacements work in the intended scope, scanners and gates cover relevant paths, and exceptions or exclusions have owners and review conditions. Keep verification claims bounded by the evidence collected.
- **Records and reporting:** Record useful metadata such as type, affected location, owner, timestamps, response status, and verification evidence without storing the secret value. Follow local privacy, retention, access, and incident policies.

Keep instructions vendor-neutral unless a tool or provider is already part of a verified repository convention. External references may be added when useful, but check each reference against its authoritative publisher and do not present a link as proof that a control is configured or effective.

All examples, templates, tests, and documentation must use clearly synthetic placeholders that cannot function as credentials, such as `EXAMPLE_ONLY_NOT_A_SECRET`. Do not include realistic tokens, private keys, passwords, connection strings, or other usable credentials. Explain that copied examples must remain synthetic. Do not print, copy, commit, or place any discovered real credential in test output, diagnostics, or reports. Do not scan remote systems, secret stores, or unrelated user data as part of this documentation task.

## Module implementation and integration

1. Create the module under `augment-extensions/workflows/secrets-hygiene/`.
2. Include the files needed for a complete module according to current repository conventions. At minimum, provide a clear `README.md`, `module.json`, an indexed set of substantive lifecycle rules, and an `examples/README.md`. Add useful synthetic examples or templates if they improve the workflow.
3. Make the README explain purpose, scope, limits, rule navigation, lifecycle use, installation, search/show usage, and `augx gui` usage. State clearly that the module supplies static guidance and does not run scanners or rotate credentials.
4. Define valid workflow metadata, useful search tags, installation guidance, a complete `files` inventory, a suitable `guiAssets` inventory, and the measured recursive character count using the repository’s established schema and counting utility. Keep the manifest consistent with the actual file tree.
5. Ensure every intended Markdown guide and example can be browsed in the terminal GUI and is included in the distributable package. Do not expose `module.json` or other metadata as a user-facing guide.
6. Update only the maintained documentation, inventories, coordination records, specs, and generated catalogs required by repository conventions. Use the supported catalog generator or check command for generated content. Keep module counts and descriptions accurate.
7. Add focused automated tests following existing module and GUI package patterns. Tests must establish the new module is discovered once, validates, has consistent metadata and inventories, supports relevant search terms, exposes the intended content through `augx show`, and survives packaging for GUI browsing. Confirm that generic GUI behavior can browse its assets and offer the same workflow link management as other modules.
8. If testing demonstrates a real generic GUI defect, make the smallest justified correction and add regression coverage. Otherwise do not add module-specific GUI logic.

Treat a test that confirms the module can be discovered or its content can be displayed as separate evidence from manually operating an interactive TTY. Report the distinction accurately.

## Acceptance criteria

The work is complete only when all applicable criteria below are met:

1. `workflows/secrets-hygiene` exists as one valid, uniquely discoverable workflow module with complete manifest metadata and an accurate file inventory.
2. Its rules provide a connected, actionable lifecycle for detection, triage, containment, rotation, removal, verification, and prevention, while remaining adaptable to consuming project policy.
3. Its examples and templates are synthetic and do not expose or resemble usable credentials. The module does not claim to execute scanners, revoke credentials, or rotate secrets.
4. Repository-maintained indexes, catalogs, counts, and coordination records are updated where required and remain consistent with the module.
5. `augx list`, relevant `augx search` queries, `augx show`, and module validation recognize and expose the new workflow through the repository’s local CLI.
6. `augx gui` can discover, search or browse, read the declared module guides, and link or unlink the workflow through existing generic behavior. Packaged GUI assets are present, safe, and readable.
7. Focused automated tests and applicable repository checks pass, or each failure and unrun check is reported precisely. Existing modules and GUI behavior retain their prior supported behavior.
8. No unrelated files or existing user changes are lost, overwritten, or included in task staging.

Map each acceptance criterion and material risk to at least one test or other concrete verification result.

## Testing and verification

Use the current package scripts and preferred package manager after confirming them in the repository. Run the narrowest relevant checks first, then broaden as appropriate. Include:

- Focused module validation and tests for manifest consistency, file inventories, content requirements, safe synthetic examples, discovery, search, and CLI display.
- GUI integration tests that exercise browsing and link-management behavior using the repository’s established test harness.
- The installed-consumer or GUI package verifier, confirming that every declared asset is packaged and readable.
- Relevant catalog freshness checks, type checking or build, linting, and directly affected regression tests.
- Broader tests when appropriate to the affected code paths.

Run manual TTY validation only if the environment supports it. If unavailable, report it as not verified; do not substitute automated tests or mocked prompts and call them manual GUI validation. Inspect ignored build outputs before running commands that may rewrite them, and preserve any user-owned content.

Do not weaken or remove valid tests, lint rules, type checks, security controls, or validation to obtain a passing result. Do not create meaningless edge-case tests. Tests must be deterministic and assert observable behavior. Never claim a command, test, GUI interaction, or runtime behavior was executed unless you actually performed it.

For each check, record the exact command, outcome, and relevant failure details. List checks that were not run with the reason and state what remains unverified. Use this concise matrix in the final report:

| Requirement or risk | Test or verification | Expected result | Status |
|---|---|---|---|

## Delivery and final report

Follow the repository’s OpenSpec, Beads, coordination, and session-completion instructions when applicable. Before staging or publishing, inspect the exact diff and any commits ahead of the remote. Stage only files belonging to this task. Do not include unrelated pre-existing work in a commit or push. Do not force-push. If repository state prevents a safe required step, report the exact blocker and leave unrelated work untouched.

Finish with a concise implementation report containing:

1. **Outcome:** What was completed and whether each acceptance criterion is met.
2. **Design basis:** Why the module boundaries and GUI integration match the existing repository architecture.
3. **Files changed:** Each task-owned file and its purpose.
4. **Tests and verification:** Commands run, results, the test matrix, unrun checks, and remaining unverified behavior.
5. **Risks and follow-up:** Remaining limitations or justified work outside scope. For each follow-up, state the specific issue and propose a separate prompt to address it. Do not invent unresolved work.

## Constraints

- Preserve the requested module ID and purpose.
- Keep the change narrow and repository-consistent. Do not add dependencies, executable scanning or rotation services, provider integrations, policy thresholds, or unrelated security features unless repository evidence shows they are required and the request supports them.
- Do not fabricate repository files, APIs, policies, test results, or external-source claims.
- Do not claim secrets were eliminated or an environment is secure based only on static guidance or unit tests.
- Report assumptions and blockers clearly. Ask a question only if repository evidence cannot resolve a fact that blocks safe implementation.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.