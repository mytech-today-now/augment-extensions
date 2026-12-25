# Testing, Observability, and Compatibility

## Test the Authorization Matrix

Test database migrations and RLS policies with a local Supabase stack and synthetic fixtures. The documented supabase test db command runs pgTAP against the local database by default when the stack is running, but current CLI versions also have explicit remote targets. Keep --remote and database URL flags out of ordinary test scripts unless a separately authorized hosted test is intentional [14].

Cover more than the happy path:

- anonymous access and signed-in users;
- owner, non-owner, and cross-tenant reads and writes;
- missing grants, missing claims, expired tokens, and refreshed claims;
- public and private Storage downloads, listing, and signed URL issuance;
- Realtime receive and publish authorization;
- function authentication, request validation, and secret availability.

When using a local test database, remember that supabase db reset destroys local data before replaying migrations and seeds. Use disposable local fixtures. Do not run examples against a hosted project.

## Observe Without Leaking Secrets

Use the project's logs, metrics, database inspection, and advisors to investigate actual behavior [24]. Confirm that the relevant event is recorded before treating an empty log query as evidence that no request occurred. Log retention depends on plan and service, and not every event or connection is captured by default.

Record only the fields needed to diagnose a request. Redact access tokens, refresh tokens, API keys, signed URLs, personal data, and sensitive SQL parameters. If temporary logging settings are changed, capture the prior setting, limit the scope and duration, and restore the prior state after the investigation.

## Verify Compatibility at the Target

Check the target project's PostgreSQL and service versions, enabled extensions, CLI version, plan limits, network mode, and project settings before using version-sensitive behavior. Managed PostgreSQL upgrades can affect extensions and service compatibility; Supabase publishes provider-specific caveats and recommends application-level validation [25].

PostgreSQL documentation explains engine behavior, not which engine versions, extensions, or options are available for every Supabase plan. Check both Supabase's current support information and the matching PostgreSQL version documentation. Local containers and static tests do not prove hosted service behavior.

Separate evidence in reviews:

1. static source and manifest checks;
2. local migration and policy tests;
3. disposable hosted or preview-project behavior, when explicitly authorized;
4. production observations and rollout evidence.

```text
local evidence: migration applied + policy tests passed + schema inspected
hosted preview evidence: project and version recorded + scenario reproduced
release evidence: approved change + deployment result + post-deploy observation
```

Do not describe one evidence category as another. Keep broader SQL rules in coding-standards/sql, engine guidance in domain-rules/postgresql, and shared data design in domain-rules/database.
