# 02. Schema Validation and Compatible Changes

## Define the document contract

MongoDB collections are flexible by default. Once an application has a stable shape, use collection validators to reject unintended type and field changes. JSON Schema validators can express required fields, BSON types, ranges, allowed values, and nested shapes. Test the exact rules against the chosen Server version and driver serialization.

Validation does not automatically repair existing documents. Review existing data before tightening a validator. Understand the selected `validationLevel` and `validationAction`: `strict` checks inserts and updates, `moderate` treats already-invalid documents differently, and `constraint` enforces the stricter Server 9.0 behavior described below. The `error` action rejects violating writes; `warn` records violations while allowing them. A validator is data-integrity protection, not authorization or a complete application security boundary. Authorized callers can have options to bypass validation; manage that privilege narrowly.

MongoDB Server 9.0 adds the `constraint` validation level. It requires compliant documents, restricts validator changes and bypass behavior, and scans existing collection contents when enabled. The 9.0.10 release notes include a fix involving the `validate` command and non-compliant documents at this level. Check the exact patch notes and prerequisites before adopting this version-sensitive feature.

## Roll out schema changes compatibly

Use an expand, migrate, contract sequence when old and new application versions can overlap:

1. Add fields or indexes in a form both application versions can tolerate.
2. Deploy readers and writers that understand the old and new representations.
3. Backfill in bounded, restartable batches. Use stable filters, record progress, and make re-running a batch safe.
4. Compare counts and representative values, then enable stricter validation after legacy data is compliant.
5. Remove the old representation only after consumers no longer depend on it and rollback needs are understood.

Do not assume a validator change, index build, collection modification, or large backfill is free of load or lock impact. Assess write load, disk, replication lag, transaction or index-build limits, and maintenance requirements for the exact deployment. Preserve a rollback path and a tested backup before a high-impact change.

## Keep versions and migrations observable

If documents have multiple schema generations, use an explicit version or discriminator where it improves deterministic reads and migrations. Avoid inferring versions from fragile combinations of optional fields. Track migration progress and invalid records without logging sensitive values.

Test the migration from realistic old documents through the new validator and application. Include retries, interrupted batches, duplicate keys, concurrent writes, and application versions that overlap. Record the Server version and FCV used in migration verification.

References: [schema validation](../sources.md), [validation levels](../sources.md), [Server 9.0 release notes](../sources.md), and [upgrade paths](../sources.md).
