# Local Development and Migrations

## Keep Schema History Reviewable

For projects using Supabase CLI migrations, treat versioned migration files as the reviewed history for schema changes. Pick a single source of truth for schema edits. Do not maintain the same schema independently in migrations, Dashboard-only edits, and declarative files without an explicit reconciliation plan [10][11][12].

The following example targets only a local development stack. It requires a compatible container runtime. The reset command destroys the local database contents and recreates the schema and seed data from the checked-in project files.

```bash
supabase start
supabase migration new add_notes
supabase db reset
supabase test db
supabase stop
```

Before a local reset, preserve any local-only data that matters. Never add a remote-target flag to this routine validation path.

## Review Drift Before Deployment

A hosted schema may contain Dashboard edits or changes made outside migration history. Compare that state with the repository before proposing a deployment. A pull or diff operation can write migration files and may update hosted migration history after confirmation, so review its output and target before accepting it [11][12].

- Inspect generated SQL, including grant changes, default privileges, managed schemas, extension statements, and non-transactional steps.
- Keep each migration small enough to review and order it with the project history.
- Use additive expand-and-contract changes when old and new application versions may run together.
- Check lock duration, backfill size, indexes, extension availability, and rollback limits with domain-rules/postgresql.
- Seed only synthetic or explicitly approved development data. Never commit production data, personal data, credentials, or access tokens.

## Hosted Changes Need an Explicit Gate

Hosted migration commands can change the selected project's schema. Before any hosted apply, confirm the project reference, environment, migration history, backup or recovery path, planned availability impact, and authorization. First validate the same migrations against a disposable local stack and a representative non-production project. Inspect the CLI dry-run output for the exact target. A dry run is a preview, not proof that the hosted apply will succeed.

The current CLI documentation describes db push with --dry-run and --remote for preview and db reset with --remote as destructive. Never use a remote reset for production. Do not present an apply command as routine local validation [11][13].

CLI options can change between releases. Check the installed supabase version and its help output, then use the matching official CLI reference. The current documentation describes the CLI v3 --remote selector and notes that some earlier remote selectors are deprecated or removed in later versions [12].

## Evidence

- Keep migration diffs and local reset results with the code review.
- For hosted changes, record the exact target and reviewed preview separately from the completed apply result.
- Do not treat local compilation, a successful local reset, or a preview as hosted migration evidence.
