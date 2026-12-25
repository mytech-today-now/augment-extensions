# Active Record and Data Integrity

Use this rule when changing Rails persistence, associations, migrations, transactions, or queries. Model validations improve feedback, while database constraints protect persisted data across writers and races. See sources 12 to 16 in `sources.md`.

## Models and associations

- Keep model behavior aligned with the existing domain boundaries. Use associations to express real relationships and specify dependent behavior only when deletion semantics are known.
- Validate user-facing data at the model boundary where appropriate, and validate inputs before building expensive or unsafe queries. A validation is not a substitute for a database constraint when concurrent writes can violate an invariant.
- A uniqueness validation alone is race-prone. Back it with a unique database index when uniqueness must hold for persisted rows, and handle the database conflict according to the application's response contract.
- Use foreign keys, `NOT NULL`, unique and check constraints where the selected database and schema support the needed invariant. Review existing rows and deployment order before adding a restrictive constraint.
- Keep callbacks focused on local, predictable lifecycle behavior. Hidden network calls, mail delivery, or job scheduling in callbacks can surprise callers and complicate transactions. Prefer an explicit application boundary when side-effect ordering matters.
- Do not add callbacks, associations, or polymorphism only because Rails supports them. Follow the data model and access patterns already used by the application.

## Transactions and side effects

- Put a transaction around related database changes that must commit or roll back together. Document or test which failures trigger rollback.
- A database transaction does not include an email server, queue backend, object store, or external API. Do not claim external work is atomic with a database commit.
- Enqueue external work after the data it needs is committed, using the Rails version's supported after-commit behavior or the application's existing outbox pattern. Make consumers idempotent when retries or duplicate delivery are possible.
- Avoid long-running network calls or user interaction while holding a database transaction open. Keep locks and transaction duration bounded.
- Use row-level or advisory locking only when the concurrency invariant requires it. Verify adapter-specific locking behavior against the production database.

## Migrations and schema changes

- Make schema changes additive and reversible where practical. Confirm the target Rails version and database adapter support every migration method and option used.
- Add indexes that support observed queries and constraints that enforce data integrity. Consider index size, write cost, lock behavior, and deployment impact for large tables.
- For large or populated tables, separate schema creation, backfill, constraint enforcement, and removal into a staged rollout that remains compatible with concurrently deployed application versions.
- Avoid destructive data changes in a migration unless the data has been preserved, the rollback behavior is understood, and the release plan accounts for every running version.
- Test important migrations against the production database engine and version. A SQLite-only migration test does not verify PostgreSQL or MySQL locking, types, index, or constraint behavior.
- Use the migration history and schema dump expected by the repository. Do not edit generated schema state without understanding the migration workflow.

## Safe and efficient queries

- Use Active Record relation methods and bound values for data queries. Never interpolate untrusted input into SQL strings.
- Allowlist column names and directions for user-selectable ordering. SQL bind parameters represent values, not arbitrary identifiers.
- Keep relations lazy until their results are needed. Limit selected columns only when the consumer can operate without omitted attributes.
- Inspect loops and templates for association access that can cause N+1 queries. Use `includes`, `preload`, or `eager_load` according to the needed query semantics and verify with the generated SQL or application diagnostics.
- Add pagination or another explicit bound when a request could return an unbounded collection. Avoid loading an entire table into memory for a batch job.
- Use `find_each` or a version-appropriate batch API for large jobs, but verify ordering and consistency assumptions. Benchmark representative data before introducing counter caches, custom SQL, or query hints.
- Consider tenant and authorization scopes in every query path, including exports, jobs, callbacks, and background tasks.

Keep a listing scoped and bounded before rendering it:

```ruby
Article.where(published: true).order(created_at: :desc).limit(20)
```
