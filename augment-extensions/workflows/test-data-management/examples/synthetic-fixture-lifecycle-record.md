# Synthetic Fixture Lifecycle Record

**Status:** Fictional format example. No test or cleanup was performed.

Every name, identifier, value, environment, and outcome below is synthetic. The example is not a default policy, an approval, or evidence about a real system.

## Before setup

| Field | Fictional example value |
| --- | --- |
| Test purpose | Exercise an invoice-to-customer relationship check. |
| Data owner | Synthetic Example Project data steward role. |
| Test owner | Synthetic Example Project test maintainer role. |
| Source | Generated offline from documented synthetic fixture version `SYNTHETIC-FIXTURE-01`. |
| Classification | Synthetic; verify that all adapted values remain fabricated. |
| Target | Disposable fixture environment `SYNTHETIC-ENV-07`. |
| Identity | Dedicated test identity `SYNTHETIC-RUNNER-01`; no real credential is shown. |
| Retention | Use the consuming project's approved expiration rule. No duration is assumed here. |
| Cleanup owner | Synthetic Example Project test maintainer role. |

## Fixture shape

```text
customer_id: SYNTHETIC-CUSTOMER-001
customer_name: Synthetic Example Customer 001
contact_email: member-001@example.invalid
invoice_id: SYNTHETIC-INVOICE-001
invoice_customer_id: SYNTHETIC-CUSTOMER-001
expected_case: the invoice references the same synthetic customer
```

The `.invalid` address is a placeholder. It must not be changed to contact a real person. The fixture is generated for this fictional example, not copied or transformed from an actual customer record.

## Isolation and checks

- Use only the exact disposable target identified above. Confirm its owner and environment before setup.
- Give each parallel run a distinct synthetic namespace so fixtures cannot collide or alter another test's state.
- Check the expected schema and the customer-to-invoice relationship before using the fixture.
- Confirm that the test has no route to real mail, payment, or customer services. The record does not claim that such a check occurred.
- Keep diagnostics limited to a synthetic run reference and outcome. Do not log full data when a summary is enough.

## Cleanup record

| Check | Fictional state |
| --- | --- |
| Planned resources | The fixture rows in `SYNTHETIC-ENV-07`, created only by this test. |
| Planned cleanup | Remove those exact test-owned rows using the consuming project's approved method. |
| Cleanup status | Planned, not attempted. |
| Verification | Not performed. |
| Unresolved cleanup | None reported in this fictional record; this is not evidence that cleanup happened. |
| Evidence handling | Store an approved, redacted record under the consuming project's retention and access rules. |

An actual record must distinguish planned, attempted, and independently verified cleanup. If ownership or target cannot be confirmed, leave the resource untouched and assign the issue to its responsible owner.
