# Design

## Context

Module manifests drive the existing CLI and generic GUI discovery, search, asset browsing, and link management. The repository also maintains explicit module inventories in the terminal-manager specification and installed GUI verifier. The broad `domain-rules/database` module already covers database concepts, including key-value stores, while no dedicated Redis module exists.

## Goals / Non-Goals

**Goals:**
- Add a framework-neutral Redis Open Source guide with official references checked on 2026-12-17.
- Keep Redis version, topology, and product compatibility claims explicit.
- Verify complete source and installed-package asset discovery and generic GUI operations.

**Non-Goals:**
- Choose a Redis client, framework, hosting provider, topology, or data-store role for consumers.
- Connect to a Redis server, install Redis, or manage live data.
- Add Redis-specific CLI or GUI behavior.

## Decisions

- Use `augment-extensions/domain-rules/redis/` and the canonical ID `domain-rules/redis`. This follows the nearest PostgreSQL, Docker, and Kubernetes domain modules.
- Keep the guide scoped to Redis Open Source. Cite the rolling official Redis documentation with a checked date, require consumers to match the documentation to their server version, and avoid implying that compatible products or managed services share every behavior.
- Organize rules around the consuming decisions: data modeling and key design; expiration, caching, eviction, and memory; atomicity and retries; client lifecycle; security; persistence and recovery; topology; common patterns; and testing and observability.
- Use only fictional identifiers in static Redis command, Lua, and ACL examples. Label state-changing examples and avoid connection endpoints or destructive commands.
- Rely on generic manifest-driven discovery and linking. Update the explicit catalog, terminal-manager specification, and package verifier because those inventories require entries, not because the GUI needs special code.
- Use a source Jest integration test with disposable project configuration and the existing package verifier for installed-consumer coverage. Do not add dependencies or require Redis infrastructure.

## Risks / Trade-offs

- [Official Redis documentation is rolling] -> Record the check date and require consumers to open the matching version and product documentation before using version-sensitive guidance.
- [Static tests cannot prove live Redis behavior] -> Keep examples reviewable, verify source and packaged GUI behavior, and state that no Redis server or provider was exercised.
- [The checkout contains unrelated PostgreSQL edits to shared catalogs and verifier files] -> Add Redis entries to the current worktree without regenerating, staging, or committing the PostgreSQL work.

## Migration Plan

No data migration is needed. A consuming project can search for and link `domain-rules/redis` through existing Augx workflows. Unlinking it uses the existing generic link manager.
