# Test Data Management Rule Index

Use these rules before creating, importing, transforming, using, sharing, or removing test data and its supporting resources. Apply the consuming project's policy and approval process throughout.

1. [Authority and environment](01-authority-and-environment.md): identify the purpose, owner, source, classification, target, and applicable rules before data use.
2. [Synthetic fixtures](02-synthetic-fixtures.md): prefer useful, reproducible synthetic data and keep it away from real identities and services.
3. [Approved sources and transformation](03-approved-sources-and-transformation.md): use source data only with approval and assess transformations and residual disclosure risk.
4. [Isolation and controlled use](04-isolation-and-controlled-use.md): separate tests and environments and fail safely when a target or permission is uncertain.
5. [Validation and disclosure](05-validation-and-disclosure.md): validate both test usefulness and remaining disclosure risk.
6. [Cleanup and recovery](06-cleanup-and-recovery.md): plan bounded cleanup before setup and handle success, failure, and interruption.
7. [Review and reporting](07-review-and-report.md): record decisions, evidence, exceptions, cleanup state, and follow-up ownership.

## Relationship to Test Generation

[Test Generation's test data and isolation rule](../../test-generation/rules/05-test-data-and-isolation.md) covers fixture setup and independence for test cases. Use this workflow for the wider source-to-cleanup lifecycle. Keep case design in the test plan and data governance and lifecycle decisions here.

## Stop conditions

Stop before data access, import, transformation, sharing, or cleanup if the owner, authority, allowed purpose, target environment, permission, or resource boundary is unknown. Do not guess and do not treat a successful command or a module link as authorization.
