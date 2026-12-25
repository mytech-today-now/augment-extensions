# Design

## Context

See proposal.md for the motivation. Domain-rule modules use `module.json` for discovery and an explicit text-file inventory; metadata mirrors the searchable manifest fields. `discoverModules()` and the generic terminal manager already handle search, static assets, and link management. The package verifier maintains its own explicit module list. PostgreSQL, Redis, and MongoDB modules establish the closest content and test patterns.

## Goals / Non-Goals

**Goals:**

- Provide current, project-agnostic guidance for Supabase services and their boundaries with PostgreSQL.
- Keep metadata searchable without causing Supabase terms to collapse into generic database, SQL, or PostgreSQL results.
- Prove the module and all intended assets work through the built CLI and a fresh installed package consumer.

**Non-Goals:**

- Add Supabase-specific GUI code, a second module registry, a database connection, or a provider integration.
- Choose a consuming project's client, framework, migration policy, authorization model, or deployment topology.
- Change the root Augx package version or run any Supabase command.

## Decisions

1. **Use the canonical `domain-rules/supabase` module and existing manifest discovery.** The current manager already searches valid manifest metadata and browses contained README, rules, and example files. A dedicated registry or menu would duplicate behavior and is unnecessary unless a focused test proves a generic path is missing.
2. **Keep the searchable description and tags Supabase-specific.** Do not put generic `PostgreSQL`, `SQL`, or `database` aliases in manifest search fields. Explain those relationships in the module content and link to the relevant neighboring modules instead. This keeps distinguishing CLI searches stable.
3. **Use an explicit inventory and module-scoped LF.** Follow neighboring domain modules with synchronized `module.json`, `metadata.json`, `VERSION`, changelog, README, sources, rules, and static examples. Compute the recursive count with the repository helper after final content changes; keep the result below 50,000 characters for comfortable headroom.
4. **Keep provider claims date-checked and avoid executing examples.** Use current first-party Supabase docs and official PostgreSQL docs for engine behavior. Label local-only destructive operations, require a reviewed target before hosted changes, and use placeholders. No module test or packaged browse path will contact a provider.
5. **Update maintained contracts where the repository requires them.** Add one curated `modules.md` entry and category total, regenerate `cli/MODULES.md` with the catalog command, add the canonical ID and focused search/lifecycle checks to the installed-consumer verifier, and add an integration test patterned on MongoDB and PostgreSQL.

## Risks / Trade-offs

- [Supabase terminology and limits change over time] -> Record the source check date, use exact current key terminology, include legacy-key context, and ask consumers to recheck official documentation when adopting version-sensitive features.
- [An overly broad manifest description could merge distinct searches] -> Keep generic database and PostgreSQL terms out of searchable metadata and test positive and negative queries against neighboring modules.
- [Long guidance can exceed established module budgets or drift in count] -> Keep the inventory focused, use the canonical recursive counter, enforce a limit in the integration test, and apply LF to the whole module.
- [Source discovery does not prove package inclusion] -> Verify a freshly packed artifact and installed consumer, including all module assets and generic GUI lifecycle behavior.

## Migration Plan

There is no database or provider migration. Add the module and inventories, validate the source tree, build and pack the package, then run the isolated consumer verifier. Roll back by reverting the scoped feature commit if review rejects it; do not alter a live Supabase project.
