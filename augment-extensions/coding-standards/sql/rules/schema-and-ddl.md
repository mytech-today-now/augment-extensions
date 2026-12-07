# Schema and DDL

Treat schema as a versioned interface between application releases, background jobs, reports, and other consumers. Design names and constraints for stable use, then change them through reviewed migrations.

## Naming and definitions

- Use a consistent singular or plural table convention and lowercase snake_case for new unquoted names. Use a schema or namespace to group related objects where supported.
- Name primary keys and constraints predictably, such as pk_customer, fk_order_customer, uq_customer_email, and ck_order_total_nonnegative. Follow an existing project convention if generated names are part of its tooling.
- Give indexes a purpose-oriented name, such as ix_order_customer_created. Name views after the stable interface they expose.
- Choose types from the consuming domain and dialect. Specify precision and scale for exact decimals, appropriate length or large-object behavior for text, and timezone semantics for temporal values. Do not use a floating-point type for exact currency.
- Express integrity in the database when it must hold for every writer: NOT NULL, UNIQUE, CHECK, and FOREIGN KEY constraints where supported and appropriate.
- Make nullability and defaults intentional. A default does not replace application validation or make a column non-null.

## Migration sequencing

Use an expand, migrate, contract sequence for changes that must work while old and new application versions overlap:

1. Add the new nullable column, table, or compatible index without removing the old contract.
2. Deploy code that can read both forms and writes the new form safely.
3. Backfill in bounded, restartable batches. Record progress and check for concurrent writes.
4. Verify counts and invariants, then enforce constraints after existing rows satisfy them.
5. Remove the old path only after all deployed readers and writers have moved.

```sql
-- PostgreSQL-style expansion. Backfill and enforce separately.
ALTER TABLE app_user
    ADD COLUMN display_name varchar(120);
```

The exact DDL, lock duration, and transactional behavior are engine-specific. Avoid long blocking table rewrites in production without understanding the target engine's options. Large indexes, foreign keys, and NOT NULL changes may need staged validation or online features that vary by product.

## Rollback and data safety

For each migration, describe its forward effect and a safe recovery path. A syntactically reversible DDL statement may still lose data when reversed. Do not drop or narrow data until the rollback window, backups, consumers, and retention requirements are understood. Prefer restoring compatibility or rolling forward when destructive reverse migration cannot recover removed values.

Make migrations idempotent only when the migration system can safely reconcile partial completion. Do not hide unexpected schema drift with broad IF EXISTS guards. Check preconditions, expected object definitions, and migration history. Avoid editing an already-applied migration; add a new one.

Use explicit transaction control only where the engine and runner support it. Some DDL commits implicitly or has restrictions inside transactions. Test the actual migration path on a disposable copy with the production engine version before release.
