# Fictional Profile Save Flow

This example describes a fictional profile form. The field names and validation rule are illustrative inputs, not product policy.

## Goal and initial condition

- **Goal:** Update a display name in a fictional team workspace.
- **Initial state:** The saved profile is visible and the form is ready.
- **Fictional validation input:** Display name must not be blank.
- **Product inputs still required:** Actual validation, authorization, service behavior, retry safety, and any offline policy.

## State and transition table

| Current state | Event | Guard | Next state | Feedback | Side effect and recovery |
|---|---|---|---|---|---|
| Ready | Edit the display name | Form is available | Dirty | Edited value is shown | No write occurs |
| Dirty | Activate Save | Display name is blank | Validation error | Error is associated with the field and announced | No request; keep the value so it can be corrected |
| Dirty | Activate Save | Display name passes the fictional validation rule | Pending | Save status is visible and announced; Save is disabled while the request is pending | Send one update with a snapshot of the submitted value |
| Pending | Matching request succeeds | Response belongs to the submitted request | Saved | Confirm the saved display name | Replace the saved baseline with the confirmed response |
| Pending | Request fails | No authoritative success response arrived | Recoverable error | Explain that save was not confirmed and offer a safe next step | Preserve the draft; enable retry only when the project confirms it is safe |
| Pending | User requests Cancel | Service confirms that the write did not commit | Dirty | Announce that the save was cancelled | Stop the request and retain the draft for editing or retry |
| Pending | User requests Cancel | Commit status is uncertain | Recoverable error | Explain that the save result is unknown | Keep the draft and reconcile the authoritative saved value before retrying |
| Pending | Older response arrives after the user has left or started a newer edit | Response no longer matches the active intent | Current draft state | Do not show success for the newer intent or overwrite its value | Reconcile with the authoritative saved version before another write |

## Successful path

1. The user edits the display name. The form shows the edited value and exposes Save.
2. The user activates Save. The guard passes, one request starts, and pending feedback is announced. A second activation does not start another write.
3. The matching request succeeds. The form shows the confirmed saved value and announces completion.

## Validation and interruption path

1. The user clears the display name and activates Save. The field receives an associated error, focus remains on a useful control, and no request is sent.
2. The user corrects the value and retries. If the request is slow, the interface stays pending and avoids contradictory success feedback.
3. If the request is slow, Save remains disabled so it cannot start a duplicate write. If the user requests cancellation, the interface reports cancellation only after the service confirms that no write committed.
4. If the request fails or its commit status is uncertain, the entered value remains available. The interface says the save was not confirmed and reconciles the authoritative value before retrying. The project must supply whether retry is safe.

## Acceptance checks

- Verify valid and invalid submissions with the project's form test tools.
- Verify that the invalid path sends no write and preserves the entered value.
- Verify repeated activation produces at most one pending write for the same intent.
- Verify a failed request retains the draft and does not display success.
- Verify the pending and result feedback is perceivable without color or motion and is announced according to the project's accessibility guidance.
- Verify a stale response cannot replace a newer draft or claim a newer save succeeded.
