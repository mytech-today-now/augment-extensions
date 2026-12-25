# Platform Architecture and Scope

## Purpose

Review Supabase as an integrated platform around a PostgreSQL core. Separate provider-managed service behavior from engine behavior and from choices that belong to the consuming project.

## Platform Boundary

Supabase projects combine PostgreSQL with services such as Auth, the Data API, Storage, Realtime, Edge Functions, and Studio behind platform endpoints [1]. The database remains PostgreSQL, while the platform adds service APIs, managed schemas, roles, defaults, project settings, plan limits, and lifecycle tooling.

Do not assume all services share one authorization mechanism:

- Data API access is governed by exposed schemas, Postgres grants, RLS, and request identity.
- Auth issues and refreshes identity tokens and stores Auth data in the auth schema [7].
- Storage applies object policies and bucket-specific serving rules [15][16].
- Realtime evaluates channel and message authorization through its own policy flow [18].
- Edge Functions have a gateway, runtime, function configuration, and application-level checks [21][22].

The local Supabase stack is a development aid. Confirm a service behavior against the current hosted documentation and the target project's configuration before relying on parity.

## Keep Guidance in the Right Layer

- Use domain-rules/postgresql for engine behavior such as locks, query plans, indexes, and PostgreSQL upgrade semantics.
- Use coding-standards/sql for SQL syntax and practices that apply across engines.
- Use domain-rules/database for storage-agnostic design.
- Use domain-rules/security for application security architecture.
- Use this module for Supabase-managed endpoints, key types, CLI workflows, Auth, Storage, Realtime, Functions, platform versions, and limits.

Do not modify provider-owned service schemas or internal objects as a substitute for a supported platform API. The architecture documentation describes how services connect to PostgreSQL, while individual service documentation defines supported extension points and ownership limits [1][7].

## Review Checklist

1. Identify each service the change crosses and its own identity and authorization mechanism.
2. Record the target's Supabase service versions, project settings, plan limits, and local CLI version where they affect behavior.
3. Confirm whether the target is local, self-hosted, or managed. Do not infer hosted guarantees from an engine-only test.
4. Link to the neighboring Augx module when a topic is shared rather than duplicating generic rules.
5. Keep provider checks distinct from static source review and local automated tests.

```text
Data API request -> platform gateway -> Postgres role, grants, and RLS
Storage request  -> Storage API -> object policy and bucket serving rules
Realtime channel -> Realtime service -> channel authorization and delivery
```

Use sources [1], [4], [7], [18], and [21] for the provider-specific service boundaries. Verify a product guarantee again before documenting or relying on it.
