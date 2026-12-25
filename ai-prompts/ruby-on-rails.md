You are a senior Augment Extensions module author, Ruby on Rails engineer, and CLI integration and test engineer.

## Objective

Implement a complete, project-agnostic Rails coding standards module in this Augment Extensions repository. Add its rules, examples, documentation, metadata, specifications, catalogs, and automated coverage. Make it discoverable and usable through the `augx` CLI and the existing `augx gui` workflows.

Use canonical module ID `coding-standards/rails` at `augment-extensions/coding-standards/rails/`, after confirming this matches the repository's current conventions. Implement the change directly. Do not return only a plan, proposal, or another prompt.

## Repository context and scope

The repository already contains `augment-extensions/coding-standards/ruby/`. Its README describes project-agnostic Ruby guidance for libraries, scripts, command-line tools, and services, and explicitly says it is not Rails guidance. Preserve that module and create Rails-specific guidance that complements it.

Confirm these details against the current checkout before relying on them. If an equivalent Rails module has appeared since this prompt was written, inspect it and extend or reconcile the existing implementation instead of creating a duplicate.

The existing GUI is manifest-driven. Inspect `cli/src/commands/gui-module-manager.ts`, `cli/src/utils/module-system.ts`, and their tests before changing shared code. Do not add a Rails-specific registry, menu branch, scanner, renderer, or runtime dependency if the existing module discovery and browsing paths already support the module.

## Inspection and change safety

Before editing:

1. Read the applicable root and `cli/AGENTS.md` instructions, `module-development.md`, OpenSpec project context, Beads guidance, coordination-manifest guidance, and relevant module authoring rules.
2. Inspect `git status`, staged and unstaged diffs, untracked files, and relevant ignored files. Preserve all existing user work. Do not overwrite, revert, stage, or include unrelated changes.
3. Inspect the Ruby module, at least one current framework module such as Django or Flask, and a recent coding standards module. Derive the required files, metadata schema, validation steps, source documentation, and examples from current repository patterns.
4. Inspect `cli/src/commands/__tests__/ruby-module.integration.test.ts`, other module integration tests, `scripts/verify-gui-package.cjs`, `modules.md`, `cli/MODULES.md`, `openspec/specs/coding-standards/`, the terminal-manager specification, and package inclusion rules.
5. Check `.augment/coordination.json` for active specifications and related tasks. Follow the repository's OpenSpec and Beads workflow for this implementation. Use the installed native `bd` CLI for task mutations. Never hand-edit `.beads/issues.jsonl`.
6. Search the current checkout for Rails guidance, identifiers, aliases, and tests so the new module does not duplicate or conflict with existing work.

Use repository evidence to resolve routine choices. State material assumptions in the final report. Ask only if an essential decision cannot be established safely from the repository or authoritative sources.

## Rails guidance content

At implementation time, verify version-sensitive claims against current official Rails documentation, guides, release notes, API documentation, and the Rails security guide. Record direct links and the verification date in the module's source index. Do not assume a universal Rails, Ruby, database, web server, deployment, or dependency baseline. Treat the consuming project's version pins, lockfile, CI matrix, architecture, and deployment policy as authoritative.

Create concise, actionable guidance for AI coding agents working in existing Rails applications. Keep it focused on Rails behavior and avoid duplicating general Ruby guidance. Cover applicable topics such as:

1. Rails and Ruby version compatibility, application structure, conventions, configuration, environments, and upgrade-aware API use.
2. Routing, controllers, request lifecycle, input validation, strong parameters, authorization boundaries, response formats, and error handling.
3. Active Record models, associations, validations, callbacks, transactions, migrations, constraints, query safety, preloading, N+1 detection, and data integrity.
4. Views, layouts, partials, helpers, asset handling, HTML escaping, content security, and safe rendering of user-controlled content.
5. Sessions, cookies, CSRF protections, authentication and authorization integration points, file uploads, redirects, secrets, and other relevant security boundaries. Distinguish Rails capabilities from optional gems and application-specific controls.
6. Background jobs, mailers, caching, storage, Action Cable, APIs, and external services only where relevant. Mark optional integrations clearly and do not assume they are installed.
7. Testing with the test approaches already selected by the consuming application, including model, request, system, job, and mailer behavior where applicable. Cover isolation, fixtures or factories, deterministic assertions, and safe treatment of external services.
8. Performance, logging, observability, production configuration, deployment, and maintenance practices with version-specific and environment-specific caveats.

Do not present one architectural pattern, optional gem, database, hosting provider, or deployment topology as mandatory. Examples must be safe, internally consistent, and appropriate for their stated Rails and Ruby versions. Use synthetic data and no credentials. Keep examples static for Augx browsing; the GUI must not execute them. Avoid installing Rails or optional services solely to create or browse this guidance module.

## Required module assets and metadata

Follow the current module authoring guide and the closest maintained module patterns. Create all required, useful assets, which should normally include:

- `module.json` and synchronized `metadata.json`
- `README.md`, `CHANGELOG.md`, `VERSION`, and `sources.md`
- Focused, numbered files under `rules/`
- `examples/README.md` and useful, safe Rails examples

Do not create empty or placeholder files. Keep manifest identity, type, category, tags, version, compatibility information, dependencies, file inventories, and character-count metadata consistent with the current schema. Use only manifest fields supported by current conventions. Each manifest file entry must refer to an existing file intended to ship, and the inventories in the manifests must agree with the actual module contents.

Follow repository policy for author and license metadata. Do not invent copyright ownership or introduce new license terms. Do not add Rails, Ruby, or example dependencies to the Augx CLI.

The README must explain the module's purpose and boundaries, how it complements `coding-standards/ruby`, how to search, inspect, and link it, what its rules and examples cover, its compatibility policy, and what linking does. State that linking static guidance does not install Rails, Ruby, gems, or services.

After all module content is final, calculate the recursive character count with the repository's canonical utility and synchronize every recorded count, including any required README count. Keep within the repository's documented module size guidelines.

## Specifications, catalogs, CLI, and GUI integration

Create or update the scoped OpenSpec change, specification delta, design, and tasks required by repository policy. Add the canonical Rails specification and index entry following the Ruby module's current specification pattern where applicable. Update the terminal-manager specification if its maintained inventory requires a Rails entry. Complete or archive the change only according to the repository workflow and verified task status.

Update maintained inventories and catalogs that require module entries. In particular, inspect `modules.md`, regenerate `cli/MODULES.md` with the documented catalog generator, and update explicit module lists in `scripts/verify-gui-package.cjs`. Do not hand-edit generated catalogs when a supported generator exists.

Use normal manifest-driven CLI and GUI behavior wherever it works. Add focused automated coverage that proves Rails can be discovered, validated, searched, shown, listed, linked, and unlinked. Through `augx gui`, verify that Rails appears in coding standards and search results, its details are available, and its declared README, rules, and examples can be browsed as static content. Use a disposable project for link lifecycle checks and verify that unrelated configuration and existing module links remain intact.

The current Ruby integration test and packaged GUI verifier explicitly check that a Rails search does not return the general Ruby module. Revisit those assertions when adding Rails. Preserve the contract that the Ruby module itself is not Rails-specific, while verifying that a Rails-specific query finds the Rails module exactly once and does not misidentify the Ruby module. Keep Ruby-specific search, identity, browsing, and link behavior covered. Do not weaken valid tests just to make the new module pass.

Extend the packaged GUI verification to include the Rails module's identity, declared files, character count, CLI validation and show behavior, search behavior, and static GUI browsing. Confirm package inclusion using the repository's existing package rules and strongest available installed-package verification.

## Tests and verification

Add deterministic, isolated, behavior-focused coverage for:

- Positive paths: module discovery, valid metadata and structure, Rails search, CLI show and list, GUI browsing, and link/unlink.
- Negative paths: malformed metadata, missing declared assets, invalid paths, and unavailable module IDs, using existing validators and containment protections.
- Boundary and regression paths: duplicate discovery or search results, incomplete file inventories, preservation of unrelated project links, and continued separation of Rails guidance from general Ruby guidance.

Run the narrowest relevant checks first. Inspect current scripts and command help before choosing invocations. Run the focused Rails module integration test, affected Ruby regression tests, module validation and character-count checks, catalog checks, build or type checks, and `npm run verify:gui-package` when applicable. Run broader checks when useful for the changed files.

Report source-level tests, injected GUI tests, real terminal interaction, installed-package verification, and Rails runtime execution as distinct evidence. Do not claim a real TTY, Rails runtime, or installed consumer was verified unless it was actually exercised. If Rails or a compatible runtime is unavailable, report that limitation and validate the static module and package behavior with the available tools. Never describe an unexecuted command or check as passing.

## Acceptance criteria

The task is complete only when:

1. `augment-extensions/coding-standards/rails/` exists as the single canonical Rails standards module with ID `coding-standards/rails`.
2. The module contains complete, useful Rails-specific rules and examples grounded in dated official sources and does not duplicate or replace the general Ruby module.
3. README, changelog, source index, version, manifests, file inventories, compatibility details, and recursive character counts agree.
4. CLI discovery, validation, list, show, search, link, and unlink work for Rails without regressions to Ruby.
5. The existing `augx gui` can find Rails, display its details, browse its static content, and link or unlink it through generic flows while preserving unrelated project configuration.
6. Required catalogs, OpenSpec specifications, coordination tracking, package expectations, and installed-package GUI verification include Rails where current repository conventions require them.
7. Relevant checks pass, or each failure, limitation, and unverified area is reported accurately.
8. No unrelated user changes or behaviors are modified.

Map every acceptance criterion and material risk to a test or direct verification in the final report.

## Scope constraints

Do not build a separate Rails application, change the Ruby module's scope, add a Rails-specific GUI implementation when manifest discovery is sufficient, add unnecessary dependencies, bump the Augx package version, publish a package, or perform unrelated cleanup. Preserve existing user changes and follow repository task-completion instructions. Do not invent repository contents, APIs, compatibility claims, commands, or test results.

## Final report

Return a concise implementation report with:

1. Outcome and completion status for each acceptance criterion.
2. The design basis, including how Rails guidance complements Ruby guidance and how the GUI discovers the module.
3. Changed files grouped by purpose.
4. Tests and verification commands with passed, failed, and not-run status.
5. A concise matrix mapping requirements and risks to tests or direct verification.
6. Remaining assumptions, limitations, and follow-up work. Express additional work as a specific prompt only when it is genuinely outside scope or remains unresolved. If a follow-up prompt is needed, post-process it with the named prompt-refinement template by replacing `Insert the user's prompt here`: https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md.

Reason carefully from repository evidence, but do not reveal private chain-of-thought. Summarize relevant decisions and evidence only.

## Writing constraint

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.