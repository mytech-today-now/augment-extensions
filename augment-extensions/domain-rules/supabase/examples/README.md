# Supabase Examples

These files are static teaching material. The Augx CLI and GUI display them as text; they do not execute code, connect to a Supabase project, or make provider requests.

## Examples

- `clients/client-boundaries.ts` sketches a public client boundary without choosing an SDK.
- `functions/edge-handler.ts` sketches an authenticated Edge Function and secret lookup.
- `migrations/notes-policies.sql` shows a small owner-scoped table and policies.
- `testing/policy-test-plan.md` outlines isolated policy tests.
- `review/production-readiness.md` provides a review checklist.

## Safe Use

Before adapting an example, confirm the consuming project's SDK, CLI, runtime, and provider behavior against the official documentation. The SQL changes schema and policy state if applied. Use a disposable local project, inspect the migration, and reset only that local project. Never run sample changes against a hosted project without a separate reviewed deployment process.

## Browse With Augx

Use `augx show domain-rules/supabase examples/README.md` to inspect this guide. The generic `augx gui` browse flow displays each listed asset as static text.
