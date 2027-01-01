# Model and Transitions

## When this rule applies

Use it when an action has multiple outcomes, changes a view or data, depends on validation, or needs recovery. For a trivial static action, record only the fields that affect its behavior.

## Describe observable behavior

Start with the user's goal and the conditions under which the interaction is available. Record the inputs and relevant context, such as the current selection, permissions supplied by the product, connectivity assumptions, or the version of data being edited.

Use these definitions consistently:

- A **state** is an observable condition that can affect what the user sees, what they can do, or what happens next.
- An **event** is something that can trigger a change, such as activation, input, a response, dismissal, or loss of a required condition.
- A **guard** is a condition that must be true before a transition or side effect is allowed.
- A **transition** is the response to an event when its guards pass. It identifies the next state, feedback, and any side effect.
- An **outcome** is the user-relevant result, including success, validation feedback, failure, cancellation, or recovery.

Do not use an internal implementation flag as a user-facing state unless it changes observable behavior. Keep the source of each guard explicit. Do not infer authorization or product policy from a label, visual state, or example.

## Record meaningful transitions

For each meaningful action, write down the initial condition, trigger, validation or guard, next state, user feedback, and side effect. Add recovery, cancel, retry, dismissal, or undo details when they apply. A concise transition table is useful:

| Current state | Event | Guard | Next state | Feedback | Side effect and recovery |
|---|---|---|---|---|---|
| Dirty form | Activate Save | Required fields are valid | Pending | Save status is visible and announced | Submit one request; keep the submitted values available for recovery |

Use the table to reveal missing paths, not to require every possible state in every interaction. Split a row when two events or guards lead to different outcomes. If multiple controls trigger the same outcome, describe whether they share a transition or have distinct feedback.

## Include boundaries

Capture behavior at the points where the next state is not obvious:

- An action is unavailable because a guard fails.
- Validation rejects input before a side effect.
- An event arrives while another action is pending.
- A user dismisses, cancels, retries, or repeats an action.
- The same result arrives after the user has moved to a newer state.
- A side effect succeeds but its confirmation feedback is interrupted.

For each boundary, state what the user can observe and which controls remain available. Do not describe only the happy path when an error or interruption changes what the user may safely do.
