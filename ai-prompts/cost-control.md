You are a senior software engineer experienced with Augx workflow modules, manifest-driven module discovery, CLI tooling, and packaged GUI integrations. Inspect the current repository, implement the requested module using its established conventions, and verify the result with repository-supported checks. Provide concise evidence for your conclusions. Do not reveal private chain-of-thought.

## Objective

Add a complete workflow module at `augment-extensions/workflows/cost-control` with the purpose:

“Ongoing cost monitoring, anomaly detection, and automatic throttling or model downgrade rules.”

Create the module files and supporting documentation expected of comparable workflow modules, and ensure the module works correctly throughout `augx gui`.

This prompt is intended to be post-processed and stored at `ai-prompts/cost-control.md`. That is a prompt-artifact path, not the module implementation path. Do not overwrite or modify that prompt artifact as part of implementing this request.

## Scope and boundaries

Implement a reusable guidance module for AI agents and software teams that need to manage AI workload costs. Its content must cover ongoing cost monitoring, anomaly detection, and rules for automatic throttling or model downgrades.

Treat this as a documentation and module-integration task unless inspection shows that the established module architecture requires a small amount of executable support. Do not build a live billing collector, connect to provider accounts, change production settings, or add external-service integrations. Do not use credentials or real customer data.

Do not invent universal prices, provider capabilities, model rankings, cost thresholds, or production policies. Where such values are needed, explain that operators must configure them from authoritative, current sources and their own requirements. Clearly distinguish measured costs from estimates and identify assumptions or missing data.

## Repository inspection

Before editing:

1. Read applicable repository instructions, including `AGENTS.md`, relevant `README.md` files, contribution guidance, and package or module-development instructions.
2. Inspect the current Git status and preserve all existing user changes, including staged, unstaged, untracked, and ignored work. Do not revert, overwrite, stage, or commit unrelated files.
3. Review the module catalog and several comparable workflow modules. Inspect their `module.json` manifests, README files, rules, examples, naming, counts, and validation conventions.
4. Trace how modules are discovered and exposed through the CLI and GUI. Inspect relevant tests and packaging scripts. Confirm the current behavior before deciding whether any GUI source change is necessary.
5. Check `.augment/coordination.json`, active OpenSpec changes, and related Beads tasks when present. Follow repository instructions and avoid creating duplicate tracking records. Use supported native tools for any required task updates.
6. Identify the repository's supported commands for module validation, catalog generation, GUI verification, packaging, tests, linting, and builds. Do not guess command names when repository documentation or package scripts can establish them.

Use repository evidence to choose the implementation. Do not rely on historical assumptions about the current checkout.

## Module content

Create the complete module structure required by current repository conventions. Use the accepted manifest schema and include only fields supported by that schema. Follow the file layout and metadata practices of the closest comparable workflow modules.

The module should provide clear, practical guidance on the following:

1. **Cost measurement and monitoring**
   - Explain useful dimensions for tracking usage and cost, such as model, provider, project, workload, time window, and input or output usage, when the available telemetry supports them.
   - Distinguish estimates, provider-reported usage, and invoiced or otherwise confirmed costs.
   - Address delayed, missing, incomplete, or inconsistent telemetry and currency or time-window differences.
   - Recommend useful dashboards, budgets, alerts, and review practices without prescribing fabricated universal values.

2. **Anomaly detection**
   - Explain how to compare current usage with an appropriate historical or configured baseline.
   - Address sudden increases, unusual usage patterns, seasonality, workload changes, and false positives.
   - Require enough context to investigate an alert before taking disruptive action.
   - Explain how to tune thresholds using the operator's workload, budget, and risk tolerance.

3. **Throttling and model downgrade rules**
   - Describe how operators can define explicit, scoped, configurable policies for throttling or selecting a lower-cost model.
   - Explain how to set observable triggers, bounded responses, recovery conditions, and escalation paths.
   - Address hysteresis or equivalent safeguards to reduce oscillation between operating levels.
   - Preserve user-configured quality, latency, availability, and safety requirements. A lower-cost model must not be assumed to be suitable for every task.
   - Require automatic changes to be authorized by explicit policy, traceable, reversible, and communicated to the appropriate operators or users.
   - Define how the system should behave when cost or usage data is stale, unavailable, or unreliable. Do not imply that one fail-open or fail-closed choice is universally correct; make the choice explicit in the operator's policy.
   - Make clear when human review or a policy exception is required.

4. **Security, privacy, and operations**
   - Minimize collection and retention of sensitive data. Do not require storing prompt or response contents to monitor costs when aggregate usage data is sufficient.
   - Protect credentials and billing data, and avoid logging secrets or unnecessary personal information.
   - Include operational review, auditability, incident response, and a way to disable or roll back automated controls.

Provide a README that explains the module's purpose, intended users, contents, and use. Include rules and examples in the format expected by sibling modules. Keep examples generic, clearly labeled, and safe to copy. Do not present fabricated provider APIs or claims as working facts. If provider-specific guidance is necessary, ground it in repository sources or authoritative documentation and label its source and date.

Keep the guidance internally consistent. Do not embed live task IDs, statuses, secrets, credentials, endpoint URLs, or user-specific billing data.

## Augx integration

Ensure the module is discoverable and usable through the supported Augx workflows:

- The module manifest is recognized by the repository's module discovery and validation code.
- The CLI can list, show, and search for the module using the actual supported command syntax.
- `augx gui` can find the module, display its details, search its content, browse its declared static assets safely, and link or unlink it using the existing workflow.
- The module and all required assets are included in the package used by the GUI.
- Any module counts, catalog entries, documentation indexes, coordination records, or generated files are updated using the repository's established source and generation process.
- Existing GUI behavior for other modules remains intact.

Prefer manifest-driven discovery and generic GUI behavior. Do not add a module-specific GUI registry or special case unless tests and source inspection demonstrate a real gap that cannot be solved through the established module metadata. If a gap requires a GUI change, make the smallest compatible change and add focused regression coverage.

## Implementation and change control

1. Make the smallest complete change that satisfies the objective.
2. Reuse existing module structures, validators, generators, and test helpers. Do not add dependencies unless necessary.
3. Keep generated files generated by their supported scripts. Do not hand-edit generated output when a generator exists.
4. Preserve unrelated behavior and public interfaces.
5. Do not add runtime billing behavior or provider integrations merely to make the module appear more complete.
6. Do not use real provider accounts, production services, or non-disposable data.
7. Never claim to have inspected, changed, built, or tested something unless you actually did so.
8. Follow the repository's required task-tracking, quality-gate, synchronization, and landing-the-plane instructions. Stage only files belonging to this task if staging is required.

## Validation

Inspect and use the repository's existing test framework and conventions. Add or update focused tests where needed. At minimum, cover the applicable cases below.

### Positive paths

- The module manifest validates and the module is included in the generated or curated catalog as required.
- CLI listing, detail display, and search return the module and relevant content.
- The GUI discovers the module, presents its details, searches it, browses its declared assets, and supports the existing link or unlink flow.
- The packaged GUI can access the module and its required files.

### Negative and boundary paths

- Invalid or incomplete module metadata is rejected by existing validation.
- GUI asset browsing cannot escape the module's allowed paths.
- Missing or malformed optional metadata is handled according to established behavior.
- Module counts and catalog output remain consistent after generation.
- Existing modules remain discoverable and usable after the change.
- If any executable behavior is genuinely required, test its invalid inputs, failure handling, boundaries, and safe fallback. Do not create executable behavior solely to justify tests.

Run the smallest relevant checks first, followed by broader checks when useful and feasible. Use synthetic examples only. Report commands exactly enough to reproduce them and distinguish passed, failed, and not-run checks. Do not claim a full packaged-GUI or manual interaction check based only on source inspection or unit tests.

## Acceptance criteria

The task is complete when all applicable criteria are met:

1. A complete `workflows/cost-control` module exists with a valid manifest and the supporting files required by comparable workflow modules.
2. Its guidance substantively covers ongoing cost monitoring, anomaly detection, and configurable throttling or model downgrade policies, including operational safeguards.
3. It avoids fabricated prices, thresholds, model capabilities, provider APIs, and live account data.
4. The CLI discovers, shows, and searches the module using supported commands.
5. The `augx gui` workflow discovers and uses the module through the repository's supported integration, including packaged assets and link behavior.
6. Required catalogs, indexes, counts, or generated artifacts are synchronized through the repository's normal process.
7. Focused regression coverage protects the new module and any affected existing GUI or discovery behavior.
8. All executed checks and any unresolved failures or unverified behaviors are accurately reported.

## Prohibited behavior

Do not invent repository contents, APIs, commands, test outcomes, provider behavior, or pricing data. Do not silently narrow the request, omit GUI integration, or claim completion while required checks fail. Do not introduce unrelated refactoring, duplicate registries, placeholder implementations, or unsupported dependencies. Do not disable tests, validation, lint rules, type checks, or security controls to obtain a passing result. Do not hide limitations or remaining work.

## Final report

When implementation and validation are complete, provide a concise report with:

1. **Outcome:** What was implemented and whether each acceptance criterion is complete.
2. **Design basis:** The repository patterns and evidence used to shape the module and GUI integration.
3. **Files changed:** Each changed file and its purpose.
4. **Tests and verification:** Tests added or updated, commands run, results, and any checks not run with reasons.
5. **Risks and follow-ups:** Remaining risks, compatibility or rollback considerations, and unresolved work. If genuine follow-up work remains, describe each item as a concise, specific prompt that could be handed to a coding agent. Do not label incomplete required work as optional.

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.