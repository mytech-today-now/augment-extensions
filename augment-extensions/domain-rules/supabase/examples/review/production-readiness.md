# Supabase Production Readiness Review

Use this checklist during design and release review. Verify current provider behavior and the project's own version, plan, and deployment configuration.

- [ ] Schema changes are versioned and reviewed before deployment.
- [ ] Local migration and rollback or recovery procedures have been exercised on disposable data.
- [ ] Exposed schemas, table grants, RPC grants, and RLS policies were reviewed together.
- [ ] Each policy has positive and negative tests for anonymous, authenticated, and cross-tenant cases that apply.
- [ ] JWT claims used for authorization come from trusted sources and have documented refresh behavior.
- [ ] Public clients contain only publishable configuration; secret credentials stay server-side.
- [ ] Privileged service operations authenticate and authorize the caller before bypassing row policies.
- [ ] Storage bucket visibility, object policies, download paths, and signed URL expiry match the data's sensitivity.
- [ ] Realtime channel access and expected delivery limits were reviewed.
- [ ] Edge Function auth mode, input validation, secret availability, logs, and failure responses were checked.
- [ ] Backups, observability, alerting, upgrade compatibility, and incident response are understood.
- [ ] No sample credentials, real project URLs, private user data, or local secrets appear in artifacts.
