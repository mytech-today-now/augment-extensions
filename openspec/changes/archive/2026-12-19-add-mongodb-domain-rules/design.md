# Design

## Context

The repository already discovers modules from `module.json` and provides generic CLI and GUI search, static asset browsing, and link management. `domain-rules/database` covers broad document-store practices, while PostgreSQL and Redis establish patterns for engine-specific rules. Catalogs, the terminal-manager module inventory, and the installed GUI verifier also contain explicit module lists.

## Goals / Non-Goals

**Goals:**

- Add MongoDB behavior guidance in the canonical domain-rules module tree and reuse existing discovery and GUI services.
- Make the source and product scope auditable through dated official documentation references.
- Validate every static asset, inventory entry, and recursive character count without a live MongoDB deployment.

**Non-Goals:**

- Select or install an application driver, ORM, hosting provider, topology, or deployment policy.
- Connect to MongoDB Server or Atlas during authoring or ordinary repository validation.
- Add MongoDB-specific CLI or GUI branches.

## Decisions

- Use `domain-rules/mongodb` with a version `1.0.0` module following the PostgreSQL and Redis domain-rules shape. The shared database module remains the home for generic document-store concepts.
- Use the MongoDB Server Manual for the 9.0 release series as the current source baseline checked on 2026-12-19. The release notes list Server 9.0.10 dated 2026-12-16. Mark version-sensitive behavior and direct consumers to the documentation for their deployed version, FCV, edition, and topology.
- Document Atlas features only through Atlas-specific official references, including edition, tier, and availability boundaries. Treat other MongoDB-compatible products as separate implementations whose vendor compatibility and operational documentation must be checked.
- Use static `mongosh`-style snippets only to illustrate query and command shapes. They do not prescribe an application driver and are not executed by validation. Use fictional collection names and values, avoid actual connection strings, and label state-changing examples.
- Keep the integration changes limited to manifest tags and module assets, catalog entries, the explicit terminal-manager scenario, source tests, package-verifier checks, and coordination metadata. Generic search and GUI code need no special-case registration.
- Calculate the final recursive character count with the repository helper after content is stable, then synchronize the README, `module.json`, and `metadata.json`. Pin LF endings for the module directory as used by neighboring domain modules.

## Risks / Trade-offs

- **Rolling documentation can change after the check date** → Record the 9.0-series baseline and date, use stable official documentation URLs, and instruct consumers to verify the exact deployed version and product.
- **Atlas capabilities differ by edition and tier** → Keep Atlas claims linked to Atlas pages and avoid generalizing them to self-managed Server or other compatible products.
- **Examples could be mistaken for ready-to-run production commands** → Mark prerequisites and side effects, use synthetic data, and keep them out of automated execution.
- **Explicit GUI inventories can drift** → Cover the canonical ID and every declared asset in both focused source tests and the installed-package verifier.
