# Design

## Context

The CLI recursively discovers module manifests and indexes canonical IDs, names, descriptions, and tags for search. The terminal manager already browses static README, rule, and example assets and uses shared link and unlink behavior. The installed-package verifier keeps an explicit module list and search expectations. The generated `cli/MODULES.md` comes from discovered manifests; root `modules.md` is curated. Current domain modules use matching `module.json` and `metadata.json`, a declared file inventory, and an exact recursive character count.

## Goals / Non-Goals

**Goals:**

- Add one standalone PostgreSQL domain module with synchronized documentation, metadata, sources, and safe examples.
- Verify the module through source discovery and generic GUI workflows, plus the installed-package consumer.
- Preserve the current SQL and broad database modules and their separate scopes.

**Non-Goals:**

- Add PostgreSQL-specific CLI or GUI production behavior, a driver, a migration framework, a pooler, or a database dependency.
- Connect to or administer a PostgreSQL server, execute examples, or claim live operational verification.
- Set a minimum PostgreSQL major version or promise compatibility beyond project-specific checks.

## Decisions

1. Use `domain-rules/postgresql` as the canonical ID. The category is accepted for domain guidance and matches other engine- or platform-specific modules. Keep version 1.0.0, use repository-authorized module identity values, and maintain matching names, descriptions, tags, inventory, and character counts in both manifests.
2. Split rules by PostgreSQL concerns instead of copying general SQL rules: version and object design; roles, privileges, and row security; transactions and concurrency; query plans, indexes, and vacuuming; connections and migrations; recovery, availability, and operations; and PostgreSQL-specific data features. Include only examples that clarify these engine-specific decisions.
3. Keep common parameter binding and SQL syntax guidance in `coding-standards/sql`, and broad relational, NoSQL, and database architecture guidance in `domain-rules/database`. Cross-link those modules instead of duplicating their general coverage.
4. Record official PostgreSQL documentation references in the module's source list and README, checked on 2026-12-17. The PostgreSQL 19 manual was the current manual on that date. Rules direct consumers to the manual matching their supported server version and do not assume PostgreSQL 19 features are available everywhere.
5. Rely on existing manifest discovery and generic terminal-manager code. Add source integration tests for search, validation, static asset browsing, and reversible link behavior. Update the package verifier's required module inventory and alias checks so the installed consumer proves packaged discovery and GUI access.
6. Regenerate `cli/MODULES.md` from the checkout-local CLI and add a concise entry to curated `modules.md`. Do not add a second production discovery registry.
7. Pin LF endings for the new module directory in `.gitattributes`. The recursive character count includes both manifests and all other module files, so stable line endings keep the declared count reproducible on Windows.

## Risks / Trade-offs

- [PostgreSQL documentation and supported majors change] -> Dated links identify the review snapshot; rules require checking the consuming project's supported version and matching manual.
- [PostgreSQL search may also match SQL guidance] -> Assert both valid results where appropriate and assert the PostgreSQL module appears exactly once.
- [Static fixtures cannot prove server behavior] -> Validate files and CLI or package behavior only; do not claim database execution, provider behavior, or operational readiness.
- [The GUI contract may regress in the installed package] -> Exercise search, static browsing, link, cancellation, unlink, and configuration preservation through both focused source integration and the existing disposable package verifier.

## Migration Plan

No database migration or runtime configuration change is needed. Ship the module and catalog updates through the repository's normal package release process. Consumers can link `domain-rules/postgresql` independently and should review the guidance against their server version and deployment environment.
