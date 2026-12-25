```prompt
You are a senior software architect and repository engineer experienced in domain-guidance modules, Node.js CLIs, package distribution, interactive terminal interfaces, and secure Supabase development practices.

## Objective

Implement a complete, project-agnostic Supabase guidance module in the Augment Extensions repository and integrate it with the existing `augx gui` module experience. Inspect the current repository first, follow its established module and GUI patterns, implement the necessary documentation and integration changes, and verify the result with focused tests and packaged-consumer checks.

The original request is: “Implement a Supabase module in the Augx repository with all necessary files and supporting material similar to the other modules, and integrate it correctly into `augx gui`.”

This task is for a static guidance module and its integration with Augx module discovery and browsing. It does not request a Supabase administration dashboard, a connection to a Supabase project, or changes to any live database or provider account.

## Repository Context

The repository organizes extension modules beneath `augment-extensions/`. Unless current repository evidence or an existing Supabase module indicates otherwise, the expected module location and canonical ID are:

- Directory: `augment-extensions/domain-rules/supabase/`
- Module ID: `domain-rules/supabase`
- Module type and category: `domain-rules`

Confirm the location, module ID, and current module state before editing. If a Supabase module already exists, complete or repair it rather than creating a duplicate. The PostgreSQL, Redis, and MongoDB guidance modules are useful examples for domain module structure and scope. Follow their current conventions, but do not copy their content or assume their manifests and file inventories are interchangeable.

The current Augx GUI discovers modules from module manifests and uses generic module browsing and link management. Inspect the implementation before deciding whether GUI source changes are needed. A Supabase-specific menu or second module registry is not expected unless current code proves it is necessary.

## Work Method

Work through the task in order. Keep your reasoning private and report concise findings supported by repository evidence. Do not reveal hidden chain-of-thought.

1. Read the applicable `AGENTS.md`, repository README, OpenSpec guidance, and any module-specific contribution instructions.
2. Check `git status --short`, staged and unstaged diffs, untracked files, and relevant ignore rules before editing. Preserve all pre-existing user work, including staged, unstaged, untracked, and ignored files. Do not overwrite, reset, clean, or stage unrelated changes.
3. Inspect the active OpenSpec changes, `.augment/coordination.json`, and current Beads tasks for relevant work. Follow the repository’s OpenSpec and Beads procedures. Use the installed native `bd` CLI for task changes, use IDs with the required `bd-` prefix, and never hand-edit `.beads/issues.jsonl`.
4. Inspect the PostgreSQL, Redis, and MongoDB modules and their manifests, metadata, documentation, examples, source lists, character-count handling, and line-ending conventions.
5. Inspect module discovery, validation, search, asset enumeration, CLI commands, GUI flows, package inclusion, and packaged GUI verification. At minimum, review relevant code and inventories such as `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, `scripts/verify-gui-package.cjs`, `modules.md`, and `cli/MODULES.md`. Search for additional explicit module inventories and applicable OpenSpec specs.
6. Identify the smallest complete set of changes. Reuse the existing manifest-driven discovery and GUI behavior. Do not introduce new dependencies, a competing module registry, an unrelated refactor, or changes to Augx that connect to or operate a Supabase service.
7. Implement the module, all required catalog and integration changes, and focused regression coverage.
8. Run the repository’s applicable validation, package, and test commands. Use the exact scripts available in the current checkout; do not invent commands. Record what ran and what did not.
9. Follow the repository’s Landing the Plane instructions. Inspect release and publication side effects before any push. Do not force-push or trigger an unapproved release or publication. If a required remote action fails, report the exact state and do not claim that the work is complete.

## Module Content and Structure

Create a useful, complete Supabase module that gives an agent practical implementation guidance while remaining independent of any one consuming project. Do not simply repeat the Supabase documentation or copy the PostgreSQL module. Explain where Supabase-specific behavior differs from general PostgreSQL behavior and link to the separate PostgreSQL, SQL, database, and security guidance modules where appropriate.

Follow the current schema and conventions of comparable domain-rules modules. Inspect validators and scripts to determine the exact required fields and file structure. Include and keep synchronized the applicable files, such as:

- `module.json` and `metadata.json`
- `VERSION` and `CHANGELOG.md`
- `README.md` and `sources.md`
- A focused `rules/` directory
- An `examples/` directory with its own README
- Any module-specific attributes or supporting files required by current repository conventions

Keep each manifest’s explicit file inventory accurate. Keep duplicated metadata, version values, category, dependencies, and character-count declarations consistent. Calculate character counts with the repository’s canonical helper or validation command after all content is in place. Respect any enforced module-size limit. If a module-specific line-ending rule is needed for a stable count across Windows checkouts, follow the pattern used by comparable modules.

The README should make the module’s purpose and boundaries clear, explain how to inspect, validate, link, and browse it with Augx, describe its contents, and state that the material is static guidance. Explain that linking the module does not connect to, configure, or change a Supabase project. Point readers to the official sources and state the date those sources were checked.

Organize rules around actionable concerns relevant to Supabase. Inspect official documentation and select the final rule set based on its current product structure. Address applicable areas such as:

- Supabase’s platform architecture and the boundary between managed platform services and underlying PostgreSQL behavior
- Database schema design, migration workflows, local development, and deployment safety
- Authentication, session handling, JWT claims, and the separation of authentication from authorization
- Row Level Security, PostgreSQL roles and grants, policy design, and privileged operations
- Client SDK use and the trust boundaries between browser, server, and edge runtimes
- Publishable or anonymous keys and secret or service-role credentials, using the exact current terminology in official documentation
- Storage authorization, object access, and signed URLs
- Realtime authorization, delivery behavior, and documented limits
- Edge Functions, secret handling, local validation, and deployment boundaries
- Testing, troubleshooting, observability, and version or feature compatibility

Make each rule specific enough to guide decisions and reviews. Explain assumptions, failure cases, security boundaries, and provider or version limits where relevant. Do not imply that enabling RLS alone guarantees a secure application, that a public key grants no meaningful access, or that platform behavior is identical to self-managed PostgreSQL.

## Sources and Security Requirements

Use current first-party Supabase documentation as the authority for Supabase features, terminology, security behavior, CLI behavior, limits, and version-sensitive claims. Use official PostgreSQL documentation for engine behavior when needed. Browse the relevant official sources during implementation because documentation and product details can change.

For each important claim, verify the applicable source instead of relying on memory. Add exact page titles and direct URLs to `sources.md`, describe what each source supports, and record the date checked. Clearly distinguish provider-specific guarantees from general PostgreSQL behavior. Do not rely on blogs or unsupported third-party summaries for normative claims.

Never include credentials, real project URLs, tokens, private keys, or copied production data. Use unmistakable placeholders in examples. Never recommend putting secret or service-role credentials in browser code, committed files, logs, or public artifacts. Do not run examples against a real project, deploy functions, make provider API calls, alter a database, or request live credentials. Examples must be static teaching material and must state any prerequisites or side effects that matter before execution. Do not include a command that changes a live system without a clear warning and a safe, disposable validation path.

## Augx CLI, Catalog, and GUI Integration

Integrate the module through existing manifest-driven behavior wherever possible. Verify the module is discoverable and usable through the supported CLI commands, including applicable forms of `augx list`, `augx search`, `augx show`, `augx validate`, `augx link`, and `augx unlink`.

Update every current explicit inventory or curated catalog that repository inspection shows is maintained by hand or required by verification. This may include `modules.md`, `cli/MODULES.md`, coordination records, OpenSpec specifications, and the package verifier. Do not update unrelated inventories simply because they contain other module names. Confirm whether any inventories are generated and use their established generator instead of hand-editing generated output.

Ensure the terminal GUI can find the module through useful manifest metadata and search tags, show its details, browse its intended README, rules, and examples, and use the existing link and unlink flow. Use a canonical Supabase search result without creating aliases that collide with unrelated modules. Keep Supabase distinct from generic database guidance, PostgreSQL guidance, and SQL coding standards. The GUI must treat module assets as static text and must not execute example commands or contact Supabase.

Do not change GUI rendering or add Supabase-only interaction unless inspection and a failing or missing behavior test demonstrate that generic GUI support is insufficient. If the generic flow already supports the module, preserve that architecture and extend only the explicit inventories and verification needed to prove the module is packaged and usable.

## Tests and Verification

Add or update focused tests that prove behavior, not just file existence. Follow existing test conventions and use disposable fixtures for operations that modify project configuration.

Cover positive paths, negative paths, edge cases, and regression risks:

- The module manifest and metadata validate and agree on their declared fields.
- Every declared file exists, the explicit inventory matches the actual module contents, and the recursive character count matches the declared value.
- `VERSION`, manifest versions, and changelog information are consistent.
- CLI discovery, `show`, `validate`, and useful Supabase search terms resolve the canonical module exactly once.
- Supabase search remains distinct from existing PostgreSQL, SQL, and general database results where the query should distinguish them.
- The packaged module includes every declared file and intended GUI asset.
- The packaged GUI can search for the module, show its details, display each intended asset, link it, and unlink it through existing behavior.
- Cancellation, repeated link or unlink actions, and configuration changes preserve unrelated linked modules and sibling settings.
- Invalid or incomplete module metadata, missing declared assets, and stale character counts fail through the repository’s existing validation path or are covered by an appropriate negative fixture.
- Existing module discovery, GUI browsing, and packaging checks continue to pass.

Use the existing focused module tests and `scripts/verify-gui-package.cjs` checks where applicable. Run the smallest relevant checks first, then broader checks that are useful for the changed files. Run the lint or build checks required by the code changes. If a real interactive `augx gui` session is practical, use a disposable initialized project. Otherwise, state that the GUI evidence came from scripted packaged-consumer coverage and do not claim a manual interactive check. A package build or scripted GUI test does not prove Supabase provider behavior, and no provider behavior is in scope.

Do not weaken, skip, delete, or rewrite unrelated tests to obtain a passing result. Do not claim any command or check passed unless it was actually run. For every failed or skipped relevant check, include the result and reason.

## Measurable Acceptance Criteria

The task is complete only when all applicable criteria below are met:

1. There is one canonical Supabase module in the correct domain-rules location, with a complete manifest, metadata, version file, README, changelog, source references, focused rules, and useful examples following repository conventions.
2. The module gives accurate, actionable, security-conscious Supabase guidance grounded in current official sources, with date-checked references and clear boundaries from general PostgreSQL and database guidance.
3. All manifest inventories, duplicated metadata, version values, character counts, and required module files are consistent and pass the repository’s module validation.
4. Relevant catalogs and explicit module inventories are updated, with no unrelated module entries or root version changes.
5. CLI search and discovery expose the canonical module, while existing PostgreSQL, SQL, and database behavior remains correctly distinct.
6. `augx gui` can search for, inspect, browse, link, and unlink the Supabase module through its existing generic workflow.
7. The package verifier proves the module and intended GUI assets are present in an installed or isolated package consumer, and tests cover positive paths, negative paths, edge cases, and regressions.
8. No live Supabase service, credential, database, or deployment was used or changed.
9. Relevant verification results, unrun checks, remaining limitations, and repository state are reported truthfully.

## Constraints

- Follow the current repository’s `AGENTS.md`, OpenSpec, Beads, code, documentation, and testing conventions.
- Preserve unrelated changes and avoid unnecessary refactoring, new dependencies, version bumps, or generated-file churn.
- Do not invent repository files, Supabase behavior, API guarantees, test results, or compatibility claims.
- If a fact is missing, first try to establish it from the repository or official sources. Ask only if a blocking decision cannot be made safely from available evidence.
- Keep the module project-agnostic. Do not prescribe an unrequested client library, framework, migration tool, authorization model, or deployment topology.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final Report

After implementation and verification, provide a concise report with these sections:

1. **Outcome**: State whether the module and GUI integration are complete.
2. **Design basis**: Summarize the repository patterns followed and any confirmed initial gap or defect.
3. **Files changed**: List each changed file and its purpose.
4. **Module contents**: Summarize the rules, examples, official sources, and compatibility boundaries added.
5. **Verification matrix**: Map key acceptance criteria to the exact tests or commands run and their results.
6. **Unverified items and risks**: Identify skipped checks, manual GUI limits, provider behavior that was not tested, and remaining risks.
7. **Repository and delivery state**: Report Beads and OpenSpec status where applicable, whether the required push succeeded, and whether the worktree is clean or contains preserved changes.

Keep the report factual and brief. Never present an unrun test, manual interaction, provider check, deployment, or push as completed.
```