# Fictional Reversible Archive Flow

This example describes archiving a fictional task in a fictional project board. It assumes the product can restore the archived item. A consuming project must verify that guarantee before offering Undo.

## Goal and initial condition

- **Goal:** Remove a completed task from the active board while retaining a way to restore it.
- **Initial state:** The task is visible and the action menu is available.
- **Fictional product choice:** Archive is reversible, so this example uses an undo message instead of a separate confirmation dialog.
- **Product inputs still required:** Actual archive permissions, restore guarantees, keyboard pattern, and notification persistence.

## State and transition table

| Current state | Event | Guard | Next state | Feedback | Side effect and recovery |
|---|---|---|---|---|---|
| Task visible | Open the action menu | User can access task actions | Menu open | Menu state and focus are available to keyboard users | No side effect; Escape or dismissal closes the menu |
| Menu open | Dismiss menu | No action selected | Task visible | Menu closes | No mutation; restore focus to the menu trigger |
| Menu open | Choose Archive | Task is archivable | Archive pending | Pending status is visible and announced | Send one archive action; prevent duplicate activation |
| Archive pending | Archive succeeds | Matching task response confirms success | Task archived | Announce the task was archived and expose Undo | Store enough product-approved context to restore this task |
| Task archived | Activate Undo | Restore is still supported | Task visible | Announce the task was restored | Send one restore action and return focus to the restored task when practical |
| Archive pending | Request fails | No success was confirmed | Task visible with error | Explain that the task remains active and offer a safe retry | Do not hide the task or claim it was archived |

## Successful and dismissal paths

1. Keyboard focus enters the action menu and moves through its actions using the project's menu convention.
2. If the user dismisses the menu, no mutation occurs and focus returns to the menu trigger.
3. If the user chooses Archive, the action begins once. On confirmed success the task leaves the active list, a status message identifies the result, and Undo restores the task when the product still guarantees it.
4. If the archive request fails, the task stays visible and the error describes the available next step.

## Acceptance checks

- Verify menu open, keyboard operation, dismissal, and focus restoration.
- Verify dismissing the menu sends no archive request.
- Verify repeated activation cannot archive the same intent twice.
- Verify success removes only the selected task and Undo restores that task.
- Verify failure leaves the task visible and never presents an unconfirmed success.
- Verify the notification is announced and the result is understandable without color, sound, or animation.
