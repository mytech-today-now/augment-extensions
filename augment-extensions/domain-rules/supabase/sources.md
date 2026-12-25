# Sources

Official sources checked on 2026-12-24. Supabase documentation is authoritative for platform-specific services, terminology, CLI behavior, and limits. PostgreSQL documentation covers engine behavior only. Recheck these sources against the project's current service and CLI versions before applying version-sensitive guidance.

## Supabase platform and security

1. [Architecture](https://supabase.com/docs/guides/getting-started/architecture) - Project services, API gateway, and the shared PostgreSQL core.
2. [API keys](https://supabase.com/docs/guides/getting-started/api-keys) - Current publishable and secret key terms, legacy keys, mapped Postgres roles, and RLS boundaries.
3. [Migrating to publishable and secret API keys](https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys) - Coexisting new and legacy keys and staged migration.
4. [Securing your data](https://supabase.com/docs/guides/database/secure-data) - Data API exposure, grants, RLS, and secret-key handling.
5. [Securing your API](https://supabase.com/docs/guides/api/securing-your-api) - Postgres grants, exposed schemas, RLS, and request checks.
6. [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) - Supabase Auth helpers, policy design, role checks, and policy testing.
7. [Auth architecture](https://supabase.com/docs/guides/auth/architecture) - Auth service layers, JWTs, Auth schema boundaries, and views.
8. [User sessions](https://supabase.com/docs/guides/auth/sessions) - Access and refresh tokens, session controls, and token refresh behavior.
9. [Custom Access Token Hook](https://supabase.com/docs/guides/auth/auth-hooks/custom-access-token-hook) - Supported access-token claims and custom claim hooks.

## Local development and migrations

10. [Local Development and CLI](https://supabase.com/docs/guides/local-development) - CLI, local stack requirements, and local development.
11. [Local development workflow](https://supabase.com/docs/guides/local-development/cli-workflows) - Migration workflow, local reset, remote deployment, and safe target review.
12. [Local database migrations](https://supabase.com/docs/guides/local-development/database-migrations) - Migration files, schema drift, and migration deployment.
13. [Running commands against local and hosted projects](https://supabase.com/docs/guides/local-development/local-and-hosted-projects) - Local defaults, explicit remote targeting, and destructive remote commands.
14. [Testing your database](https://supabase.com/docs/guides/database/testing) - Client and pgTAP test approaches and local CLI testing.

## Storage, Realtime, and Edge Functions

15. [Control access to Storage files](https://supabase.com/docs/guides/storage/security/access-control) - RLS on storage.objects, public and private downloads, and signed URL checks.
16. [Storage buckets](https://supabase.com/docs/guides/storage/buckets/fundamentals) - Private-by-default behavior and public bucket access boundaries.
17. [Serving assets from Storage](https://supabase.com/docs/guides/storage/serving/downloads) - Public URLs, authenticated downloads, and signed URL lifetime and revocation.
18. [Realtime Authorization](https://supabase.com/docs/guides/realtime/authorization) - Policies on realtime.messages, private channels, and authorization cost.
19. [Subscribing to Database Changes](https://supabase.com/docs/guides/realtime/subscribing-to-database-changes) - Broadcast and Postgres Changes trade-offs.
20. [Realtime limits](https://supabase.com/docs/guides/realtime/limits) - Plan-dependent Realtime limits and payload behavior.
21. [Securing Edge Functions](https://supabase.com/docs/guides/functions/auth) - Function auth modes, JWT validation, user-scoped access, and privileged clients.
22. [Function Configuration](https://supabase.com/docs/guides/functions/function-configuration) - Per-function settings and public unauthenticated function risks.
23. [Environment variables](https://supabase.com/docs/guides/functions/secrets) - Local and hosted secrets, reserved names, and environment access.

## Operations and PostgreSQL engine behavior

24. [Observability](https://supabase.com/docs/guides/observability) - Project logs, metrics, database inspection, and advisors.
25. [Upgrading](https://supabase.com/docs/guides/platform/upgrading) - Managed PostgreSQL upgrades, extension caveats, and validation.
26. [PostgreSQL row security policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) - Engine-level policy composition, USING, WITH CHECK, and table-owner behavior.
27. [PostgreSQL privileges](https://www.postgresql.org/docs/current/ddl-priv.html) - Engine-level grants and object privileges.
