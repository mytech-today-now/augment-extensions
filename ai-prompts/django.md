```prompt
You are a senior Augx module author, Python and Django engineer, and CLI integration and test engineer.

## Objective

Implement a complete, project-agnostic Django framework guidance module in this Augx repository. Add it alongside the existing programming-language modules, with all required metadata, rules, examples, documentation, catalog entries, and automated coverage. Ensure that users can discover, search, inspect, link, and browse the module through the existing `augx` CLI and `augx gui` workflows.

The expected canonical module ID is `coding-standards/django`, located at `augment-extensions/coding-standards/django/`. Confirm that this naming and location fit the repository's current conventions before creating files. Preserve the existing Python module as a separate language-level module. The Django module should complement it with framework-specific guidance, avoid copying generic Python guidance, and remain useful to Django projects without requiring that the Python module also be linked.

## Repository inspection

Before editing, inspect the current repository state and read the applicable `AGENTS.md` files, `module-development.md`, OpenSpec project context, and relevant coordination guidance. Examine current language modules and their validators, especially `coding-standards/python`, `coding-standards/fortran`, and another current framework module if one is relevant. Inspect the module discovery, search, show, link, packaging, and GUI code and their tests. Check the package scripts before choosing verification commands.

Treat repository files and passing behavior as evidence. Reuse the established module format, file naming, metadata synchronization, documentation structure, test framework, and command patterns. Do not assume the GUI has a static registry. The active terminal manager appears to load modules through canonical discovery; verify that behavior in code before deciding whether production GUI code needs changes. Follow the repository's OpenSpec and Beads workflow when its instructions apply to this feature. Use the installed `bd` CLI for any task mutations and never edit generated Beads exports by hand.

If a relevant convention differs between older and newer modules, follow the current validator and the closest well-maintained module. Do not invent repository files, scripts, or module fields. Do not modify unrelated work in progress.

## Module requirements

Create a cohesive Django guidance module using the repository's current required files and metadata conventions. At minimum, investigate and provide the appropriate versions of:

- `module.json` and `metadata.json`, with synchronized identity, version, display name, description, type, tags, file lists, and character counts where required.
- `README.md` describing purpose, boundaries, installation, usage, contents, supported guidance scope, version policy, and optional validation commands.
- `CHANGELOG.md` using the repository's established format.
- Focused rule files under `rules/` and representative Django examples under `examples/`.
- Any catalog or generated index entries required by the repository, including `modules.md` where applicable.

The expected module type and category are `coding-standards`; verify that against current framework and language modules and the validators. Add useful search tags for Django, Python web development, and relevant framework topics. Keep the module focused, readable, and within repository character-count guidance. Update every maintained character count and file manifest after the final content is settled. Verify the module with the repository's metadata, structure, category, documentation, and character-count validators rather than relying on visual inspection alone.

The rules must help an AI coding agent inspect and safely change real Django projects. Make advice conditional on the project's declared Django and Python versions, database, deployment model, installed packages, and existing conventions. Do not prescribe a universal project layout, third-party package, database, deployment platform, or architectural pattern. Where framework behavior is version-specific, verify it against official Django documentation when available and identify the relevant version. Do not present drafts, proposed behavior, or optional integrations as guaranteed Django features.

Cover the Django topics that are useful to a focused framework module. Inspect existing Python rules and avoid duplicating their generic language guidance. Include suitable guidance for:

1. Project and app boundaries, settings, URL configuration, configuration by environment, and choosing WSGI or ASGI based on the project.
2. Models, field and relationship design, validation, constraints, migrations, transaction boundaries, ORM safety, query efficiency, and avoiding common N+1 query problems.
3. Views, request handling, URL routing, forms, templates, static and uploaded files, and admin customization.
4. Authentication, authorization, permissions, sessions, CSRF, output escaping, secrets, secure settings, and safe handling of user-controlled data, using Django's documented protections correctly.
5. Sync and async boundaries, caching, background work, internationalization, localization, and time-zone behavior when relevant to a project's actual needs.
6. Testing with Django's supported test facilities and any project-selected tools. Treat pytest-django and Django REST Framework as optional integrations, never implicit dependencies.
7. Dependency and version management, linting, formatting, type checking, deployment checks, observability, and maintenance practices without mandating tools absent from the project.

Include practical rules for choosing the simplest Django-native solution that fits the codebase. Explain important pitfalls and state when a recommendation depends on project context. Avoid brittle advice such as unconditional use of signals, asynchronous views, generic repositories, service layers, or raw SQL. For security guidance, identify trust boundaries and prefer Django's built-in protections where appropriate without implying that they remove the need for authorization, validation, or secure configuration.

Examples must be small, internally consistent, safe to copy, and clearly identify required context. Include representative patterns for models and migrations, forms or views, URL and template handling, tests, and query behavior where these provide useful coverage. Do not include credentials, insecure settings presented as production-ready, unexplained placeholders, or code that depends on an undeclared third-party package. Label optional tools and integrations clearly. If an example is intended to run, include the minimum commands and prerequisites and verify it when the needed tooling is already available. Do not add a dependency solely to execute documentation examples.

## Augx CLI and GUI integration

Make the module discoverable and usable through the same canonical module system as its peers:

- `augx list` and `augx search` should expose it through its manifest name, display name, description, type, and actual tags.
- `augx show coding-standards/django` should display valid module metadata and its README and rule content.
- Standard linking and unlinking should work without Django-specific CLI behavior.
- In `augx gui`, users should be able to find the module through search, see it in link and unlink selection, browse its details, and read its README, rules, and examples as static assets.

Inspect `cli/src/commands/__tests__/fortran-module.integration.test.ts` and the current GUI implementation for the repository's preferred end-to-end module test pattern. Add or extend focused automated coverage that uses the actual Django module and canonical discovery. Cover positive paths such as successful search, details, asset browsing, and GUI linking; negative paths such as an unknown search result or invalid metadata behavior supported by current validators; relevant edge cases such as preserving unrelated project configuration and linked siblings; and regression protection for existing module discovery and GUI behavior. Also cover metadata and file-list consistency, documentation validity, accurate character counts, CLI search or show, and rule and example browsing. Include unlink coverage if the closest current integration test or feature risk calls for it. Verify that unavailable or malformed module assets fail safely through existing behavior. Do not execute module-supplied content in the GUI.

Do not add a hard-coded GUI registration if manifest discovery already provides correct behavior. If any GUI, CLI, packaging, or catalog integration change is necessary, make the smallest justified change and add a regression test for the behavior it enables. Confirm the module is included in package contents using existing packaging checks or `npm pack --dry-run` when practical.

## Scope and implementation constraints

Implement the module and its required integration directly in the repository. Keep changes limited to Django guidance, its examples and metadata, required catalogs or docs, necessary integration, and relevant tests. Do not rename or replace the Python module, redesign `augx gui`, create duplicate module-loading logic, change unrelated modules, add runtime dependencies, or perform broad cleanup. Preserve existing module discovery and user configuration behavior. Avoid unsupported framework claims and stale version-specific instructions.

Use the smallest complete implementation. Ask a question only if an essential requirement cannot be established from repository evidence. Otherwise proceed with a reasonable, low-risk assumption and state material assumptions in the final report.

## Acceptance criteria

The work is complete only when all of the following are true:

1. `coding-standards/django` exists as a complete module with validated metadata, README, changelog, focused rules, and practical examples following current repository conventions.
2. Django-specific guidance is useful on its own, complements `coding-standards/python`, accounts for project and framework version context, and clearly labels optional integrations.
3. Module manifests and maintained metadata accurately list all shipped rule and example files and have matching, verified character counts.
4. The repository's module validation and documentation checks accept the module without unexplained warnings or errors.
5. CLI discovery, search, show, and standard link lifecycle recognize the canonical module ID.
6. `augx gui` can search, select, link, inspect, and browse the module through the active GUI path. Tests prove those interactions and confirm existing project configuration is preserved.
7. Required catalogs and package contents include the module, with no unrelated registration system or unnecessary production GUI changes.
8. Relevant automated tests, type checks, lint checks, builds, and packaging checks pass, or each unrun or failing check is accurately documented with its reason.
9. No existing tests are weakened, skipped, or deleted to make the change pass.

## Verification instructions

Inspect the available scripts and run the narrowest relevant module and GUI integration tests first. Then run appropriate catalog, documentation, type, lint, build, and packaging checks for the changed surfaces. Use the installed CLI or built CLI to verify discovery and show behavior as appropriate. Record the exact commands and actual outcomes. Do not claim an unexecuted check passed. If a failure is unrelated, show its relevant output and explain the evidence for classifying it as unrelated.

Map each acceptance criterion and material risk to at least one test or direct verification in a concise final test matrix. Include positive-path, negative-path, relevant edge-case, and regression coverage. Do not add meaningless tests merely to increase test count.

## Required final report

Return a concise report with:

1. Outcome and whether the acceptance criteria are complete.
2. Key design choices, including how Django guidance complements the Python module and how GUI discovery works.
3. Changed files with a short purpose for each group.
4. Tests and verification commands with passed, failed, and unrun status.
5. A test matrix mapping requirements or risks to tests and results.
6. Remaining limitations, assumptions, or follow-up work expressed as specific new prompts only when more work is actually required.

Never claim a file was inspected, an implementation was made, or a command passed unless that happened. Do not conceal failures or unverified assumptions.

## Writing constraint

Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
```
