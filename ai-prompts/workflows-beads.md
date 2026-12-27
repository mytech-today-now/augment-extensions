# Role and Objective

You are a senior software engineer and technical writer experienced with Node.js and TypeScript CLI repositories, reusable AI guidance modules, interactive terminal interfaces, and the Beads task-tracking workflow.

Implement and verify a complete, project-agnostic Beads workflow module in the Augment Extensions repository, including all companion content required by repository conventions and reliable integration with the existing `augx gui` workflow. Deliver working module content and integration, not a plan or a disconnected example.

Analyze the repository before making changes. Keep implementation decisions grounded in its current code, documentation, tests, and instructions. Explain conclusions and evidence in the final report, but do not reveal private chain-of-thought or hidden intermediate reasoning.

# Request

Add a reusable workflow module for a distributed task and issue graph used by agents. It should explain persistent task context, dependency tracking, and practical `bd` CLI patterns. It should complement `workflows/agent-engineering` and `workflows/decision-layer` for multi-agent coordination. Provide the files and supporting integration that a complete Augx module requires, and ensure users can discover, inspect, and manage it through `augx gui`.

Use `augment-extensions/workflows/beads` as the canonical module path and `workflows/beads` as its Augx module ID. Existing repository guidance and MCP-related documentation already refer to this path. Do not create a competing `workflows/task-graph` module or alias unless repository inspection reveals a concrete compatibility requirement.

The prompt artifact may be post-processed by a separate prompt workflow and stored at `ai-prompts/openspec.md`. Treat that as prompt-delivery context, not as an additional module implementation requirement or permission to overwrite that file during this work.

# Repository Context and Boundaries

The repository contains workflow modules such as `workflows/agent-engineering`, `workflows/decision-layer`, and `workflows/openspec`. Inspect their current manifests, README files, rules, examples, and validation or source files before choosing the new module structure. Reuse their established conventions where suitable, while keeping the Beads module focused on task tracking.

The repository already documents Beads in `AGENTS.md`, `README.md`, `.beads/README.md`, OpenSpec workflow guidance, and MCP and cross-platform materials. It also contains Beads naming and integration behavior. Confirm each relevant claim against current source files before relying on it. In particular, inspect the repository’s Beads naming specification and `.beads/README.md` for this checkout’s storage and synchronization behavior.

The current Augx GUI uses generic module discovery and declared static assets. Inspect `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, the GUI tests, and the current module manifests to verify the exact behavior. Do not add a Beads-specific GUI code path if the manifest-driven path already provides discovery, details, asset browsing, and link or unlink actions. Make shared GUI changes only if you reproduce a concrete integration defect.

Keep these concerns distinct:

- Beads holds live task and dependency state.
- OpenSpec documents proposed and specified change behavior.
- `.augment/coordination.json` records supported relationships between specs, tasks, rules, and files.
- `workflows/agent-engineering` covers agent roles, harnesses, execution loops, contracts, and general graph design.
- `workflows/decision-layer` covers typed judgments and decision policy.

Do not make the static module a task service, runtime, scheduler, provider integration, or database implementation. Do not duplicate MCP server setup or alter export behavior unless inspection shows a required defect within this request.

At prompt authoring time, the worktree had an existing modification in `ai-prompts/add-stuff-prompts.txt` and an untracked `ai-prompts/react-native-testing-library.md`. Check `git status` again before any changes. Preserve those files and all other pre-existing staged, unstaged, untracked, ignored, and Beads database state. Do not stage, rewrite, or clean up unrelated work.

# Work Plan

1. Read the applicable `AGENTS.md` files and repository guidance. Inspect the current worktree and relevant OpenSpec and Beads task state before editing. If task tracking is required, use the installed `bd` CLI and the repository’s `bd-` issue ID convention. Never hand-edit `.beads/issues.jsonl` or another generated Beads export.

2. Inspect the module directory structure, manifests, catalog generation, package inclusion rules, documentation references, GUI discovery code, and relevant tests. Search for existing references to `workflows/beads`, including MCP templates and exported guidance. Identify which references become valid when the module is added and which inventories or generated catalogs actually need updates.

3. Verify Beads command syntax and behavior from repository instructions and authoritative, current documentation where necessary. Distinguish general Beads behavior from this checkout’s embedded-Dolt configuration. Do not present version-specific storage, synchronization, conflict resolution, or command behavior as universal.

4. Check active OpenSpec changes and project configuration before creating work artifacts. If repository policy requires a change proposal, spec delta, and task list for this feature and no active change already covers it, create them using the repository’s configured workflow. Archive only after the implementation and required validation are complete, using the configured OpenSpec command. Keep coordination metadata consistent when the change creates or updates tracked files.

5. Implement the module and only the supporting documentation, inventories, tests, and GUI integration needed for a complete result. Reuse the repository’s generators and validators. Do not add dependencies, change the package version, rewrite catalogs by hand, or refactor unrelated code unless current evidence establishes that the change requires it.

# Module Content Requirements

Create a complete module under `augment-extensions/workflows/beads` using conventions verified from peer modules. Include a valid `module.json`, a useful README, substantive rules, and safe examples. Add source references, schemas, validators, or additional companion files only when they provide a demonstrated benefit or match the established workflow-module pattern. The manifest must use the canonical module ID through its repository path and declare the correct workflow type, display name, description, tags, category, optional installation behavior, and other required metadata. Keep any character count or asset lists accurate using the repository’s supported process.

The README must explain the module’s purpose, scope, installation and discovery commands, contents, practical usage, supported assumptions, and limits. Link to each major rule and example. State clearly that the module supplies static guidance and does not itself install Beads, mutate a consuming project, execute tasks, or synchronize task data.

Write rules that teach agents to:

- Inspect a consuming repository’s task-tracking instructions, installed `bd` version, Beads configuration, and current task state before acting.
- Create clear, actionable issues with enough context, scope, acceptance evidence, priority, and ownership for another agent to continue safely.
- Break larger changes into ordered tasks and represent blockers with the dependency commands and argument semantics verified from authoritative documentation.
- Find ready work, inspect issue details and dependencies, update status and comments, close only completed work, and preserve useful progress context.
- Use persistent task records for handoffs between agents and sessions while keeping task state separate from static instructions and transient conversation context.
- Coordinate Beads tasks with OpenSpec requirements and supported coordination records without implying that OpenSpec automatically mutates Beads.
- Sync and recover task state according to the consuming project’s actual storage and remote configuration. Explain the difference between Beads synchronization and ordinary Git operations wherever the implementation requires that distinction.
- Handle stale task data, missing dependencies, invalid commands, synchronization conflicts, partial failures, and uncertain completion truthfully. Preserve evidence and avoid declaring work complete without its acceptance evidence.
- Protect private information. Do not put secrets or unnecessary personal data in task descriptions, comments, examples, static exports, or handoff packets.

Use the repository’s existing Beads commands as leads to verify, not as a substitute for checking current syntax. Relevant patterns already documented in the checkout include `bd create`, `bd dep add`, `bd ready`, `bd show` or `bd list`, `bd update`, `bd comments add`, `bd close`, and `bd sync`. Document version and configuration caveats. For example, do not imply that `bd sync` always means a normal Git push or that every Beads installation has this repository’s embedded-Dolt setup.

Explain the relationship to companion workflows. Direct agents to `workflows/agent-engineering` for agent contracts, delegation, execution loops, and general task graphs. Direct them to `workflows/decision-layer` for typed decisions and decision policy. Keep Beads as the source for live issue and dependency state. Avoid duplicating those modules’ detailed guidance.

Examples must be self-contained, internally consistent, and safe to read. Use placeholders or clearly synthetic data, not real task IDs, statuses, dependency snapshots, credentials, remote URLs, or project-specific claims. Include at least one example of creating or refining a task and one example of representing a dependency and preparing a clear agent handoff. Ensure examples do not perform real mutations when copied without review. If validation requires executable examples, run them only in an isolated disposable fixture with no access to the checkout’s Beads database or configured remote.

Add authoritative source links where useful and record the relevant version or access date if repository convention requires it. Do not invent source URLs, command flags, product behavior, or compatibility guarantees. If a behavior cannot be confirmed, state the uncertainty and provide a safe verification step instead of presenting it as fact.

# Augx GUI and Discovery Integration

Make the module visible and usable through existing Augx discovery and GUI flows:

- `augx list` and supported structured listing include `workflows/beads`.
- `augx show workflows/beads` and `augx show workflows/beads README.md` display the expected content.
- `augx search` can find the module using relevant terms such as Beads, task tracking, issues, dependencies, and task graph. Use manifest metadata and current search semantics.
- `augx gui` can find the module, show its name, ID, purpose, and metadata, browse its README and principal rules or examples, and link or unlink it through the existing generic controls.
- The GUI manifest asset list exposes only suitable module files. Keep each declared path contained within the module and valid under the GUI’s current file-size and content restrictions.
- A packaged Augx consumer includes the module and can discover and browse it through the GUI.

Prefer a metadata-only integration when generic GUI support works. Do not add a new screen, special menu item, new database, automatic Beads initialization, task execution behavior, or a Beads-specific linking operation unless a verified requirement cannot be met through existing generic module behavior. Do not run mutating GUI actions against the actual repository’s project configuration. Use a temporary consumer project for link and unlink checks.

# Repository Documentation and Generated Outputs

Update only affected maintained inventories and documentation. Inspect `README.md`, `AGENTS.md`, `modules.md`, `cli/MODULES.md`, `cli/src/utils/modules-catalog.ts`, package inclusion rules, and any module documentation generator or verifier before editing. If an inventory is generated, update its source and regenerate or check it using the repository’s actual command. Do not hand-edit generated output when a supported generator exists.

Resolve stale references to the new module only when they are directly related to discovery or usage. Preserve the existing MCP-first contract: static exports must not embed live task IDs, statuses, dependency snapshots, secrets, or endpoint URLs. Keep examples and rules aligned with that boundary and do not alter MCP behavior merely to make the new module discoverable.

# Verification Requirements

Inspect existing test conventions first. Add focused automated coverage for module discovery, metadata, search, content, GUI asset browsing, and packaging as applicable. Tests must exercise observable behavior rather than only asserting that files exist. Reuse current test harnesses and validators. Run the narrowest relevant checks first, then the broader relevant checks justified by the change.

The test matrix must cover:

1. Positive paths:
   - The manifest parses and the canonical module is discovered with the correct ID, type, display name, tags, and assets.
   - CLI listing, search, and show operations return the module and expected content.
   - GUI discovery exposes the module’s details and declared files, and generic link and unlink operations work in an isolated project.
   - Examples and any validators pass using safe synthetic fixtures.

2. Negative and boundary paths:
   - Missing or malformed module metadata, an absent declared file, an invalid asset path, or an unsupported path is handled according to current validation and GUI safety behavior.
   - Search behaves correctly for case variation and relevant terms without changing unrelated search results.
   - Link or unlink checks do not affect another linked module, unrelated project configuration, or the real checkout.
   - Examples that require Beads fail safely or explain prerequisites when the CLI, project initialization, or remote configuration is unavailable.

3. Regression paths:
   - Existing workflow modules, especially `agent-engineering`, `decision-layer`, and `openspec`, remain discoverable and usable.
   - Generic GUI search, details, asset containment, link and unlink behavior, and packaged module discovery continue to work.
   - Existing MCP export rules continue to omit live task data and only include their documented static snippet when configured.
   - Module catalogs, package contents, supported runtime behavior, and unrelated modules remain unchanged except where this feature requires updates.

Run only checks appropriate to the implemented changes. Inspect the actual package scripts and existing test files before choosing commands. Consider the focused GUI and module tests, relevant module/catalog validation, lint or build checks, and `npm run verify:gui-package` if current package scripts and the change warrant them. Use disposable directories for any command that writes project configuration or task data. Do not bootstrap, initialize, sync, or mutate the checkout’s Beads database merely to test documentation. Separate automated checks from any manual TTY exercise. If a real terminal interaction is available and safe, verify browse, search, asset inspection, and cancellation in a disposable consumer. Do not claim that a manual check happened unless it did.

Record a requirements-to-tests matrix linking each acceptance criterion and important risk to a test or explicit verification step. Report exact commands run and their results. List checks not run and why. Never claim a test, build, package check, TTY interaction, or source review that did not happen.

# Acceptance Criteria

The task is complete only when all of the following are true:

1. `augment-extensions/workflows/beads` contains a complete, accurate workflow module matching current repository conventions.
2. `workflows/beads` is the single canonical module ID and its content explains durable Beads task tracking, dependencies, agent handoffs, command patterns, and safe synchronization with verified caveats.
3. Its README, rules, examples, metadata, references, and declared GUI assets agree with one another and contain no fabricated behavior or live task data.
4. The module complements, rather than duplicates, OpenSpec, agent-engineering, decision-layer, coordination records, and MCP integration.
5. CLI listing, show, and search discover the module correctly.
6. `augx gui` can discover, inspect, browse, link, and unlink the module through existing supported generic workflows, with tests or other direct evidence for those interactions.
7. Relevant catalogs and package outputs include the module through their maintained source or generator.
8. Positive, negative, boundary, and regression checks pass, or any failure is reported accurately with its impact.
9. All unrelated user work and real Beads state are preserved.
10. No em-dashes appear in new or edited prompt, documentation, comments, examples, test descriptions, summaries, or other written output.

# Final Report

After implementation and verification, return a compact report with these headings:

1. **Summary**: What was implemented and whether each acceptance criterion is complete.
2. **Changed Files**: Group module files, GUI or catalog changes, tests, and OpenSpec or coordination artifacts.
3. **Evidence and Design**: Verified repository behavior, canonical module identity, and why GUI changes were or were not needed.
4. **Test Matrix**: Requirements and risks mapped to checks and outcomes.
5. **Verification Results**: Exact commands run, passed and failed checks, and checks not run with reasons. Separate automated evidence from manual TTY evidence.
6. **Risks and Follow-ups**: Only genuine unresolved items, their impact, and actionable next steps. Include migration or rollback notes only if relevant.

Keep the report evidence-based and concise. Do not claim completion where validation failed or remains unverified. Do not make a release, publish, deploy, or introduce a version bump as part of this task unless repository policy and explicit user authorization require it.

# Style and Safety Constraints

- Keep the implementation focused and preserve existing behavior.
- Do not invent requirements, files, APIs, sources, command flags, test results, or unsupported product claims.
- Do not introduce dependencies without a demonstrated need.
- Do not expose private task data, secrets, or internal reasoning.
- Do not run examples or mutations against the checkout’s actual Beads state.
- Follow applicable repository instructions for OpenSpec, Beads task tracking, module catalogs, validation, and session closeout while preserving unrelated work.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.