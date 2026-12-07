-- PostgreSQL-style staged change. A migration tool should record this file as
-- applied once. Do not add broad IF EXISTS guards that conceal schema drift.
-- Adapt DDL and transaction boundaries to the target engine.

-- Release 1: expand without requiring old application versions to write it.
ALTER TABLE app_user
    ADD COLUMN display_name varchar(120);

-- Backfill display_name in bounded, restartable application or job batches.
-- Check progress before enforcing the new invariant.
SELECT COUNT(*) AS rows_missing_display_name
FROM app_user
WHERE display_name IS NULL;

-- Release 2: run only after backfill and all writers satisfy the invariant.
ALTER TABLE app_user
    ALTER COLUMN display_name SET NOT NULL;

-- A reverse migration that drops display_name destroys values. Keep the
-- column until rollback and retention requirements explicitly permit removal.
