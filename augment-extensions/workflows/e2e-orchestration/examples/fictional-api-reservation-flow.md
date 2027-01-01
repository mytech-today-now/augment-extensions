# Fictional API Reservation Flow

> Fictional illustration only. The service, contract, identities, data, environment, and outcomes are invented. The pseudocode is tool-neutral and was not executed.

## Question

Can an authorized synthetic client create one reservation, read its persisted state, and repeat the operation without creating a duplicate when the service supports idempotency?

## Preconditions

- Use an isolated service environment and a disposable synthetic tenant and user.
- Obtain a scoped credential from the approved test secret store. Do not put it in source, URLs, or retained artifacts.
- Create a unique request and idempotency key for this run.
- Record whether storage, authentication, and notification dependencies are real, sandboxed, or substituted.

## Illustrative flow

```text
Pseudocode only. Replace each operation with the consuming project's API client.

namespace = allocate_isolated_test_namespace(unique_run_id)
try:
    user = create_synthetic_user(namespace, role="reservation-owner")
    response = send_request(
        method="POST",
        path="/reservations",
        credential=secure_test_credential(),
        idempotency_key=unique_run_id,
        json={"slot": "synthetic-slot", "label": "e2e-reservation"},
    )
    assert response.status == documented_success_status
    assert response.json.reservation_id is present
    assert response.json.status == "confirmed"

    saved = read_reservation(response.json.reservation_id, user)
    assert saved.slot == "synthetic-slot"
    repeated = repeat_same_request_and_key()
    assert repeated.matches_documented_idempotency_contract()

    denied = read_reservation_as_unrelated_synthetic_user(saved.id)
    assert denied.status == documented_denial_status
finally:
    delete_namespace_if_owned(namespace)
```

The field names and status values are placeholders. Confirm the real contract before adapting them. Verify response status before reading response content. Include an invalid-input response only when it covers an end-to-end boundary not already clear at a lower test level.

## Limits

This scenario does not prove production availability, every validation branch, provider delivery, or behavior outside the configured environment. If a required service or setting is unavailable, record that outcome instead of reporting a pass. Cleanup should tolerate a request that failed before creating a record and should not delete data outside this run's namespace.
