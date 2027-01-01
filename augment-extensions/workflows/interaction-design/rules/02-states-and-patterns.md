# States and Patterns

## Choose states that change behavior

When an action has multiple user-visible conditions, select only the states needed to explain its available actions, feedback, and outcomes. Useful labels include:

- **Ready**: the action can begin.
- **Focused**: the control has keyboard or programmatic focus.
- **Selected**: the item is part of the current selection.
- **Disabled**: the action cannot currently be invoked, with a perceivable reason when needed.
- **Pending or loading**: work has started and has not produced a final result.
- **Success**: the requested outcome is confirmed.
- **Empty**: there is no content or result to display.
- **Validation failure**: input does not satisfy an identified rule.
- **Recoverable error**: an attempt failed and a safe next action remains.
- **Unavailable**: the feature or resource cannot be used in the current context.

These labels are vocabulary, not a mandatory checklist. A state must have an observable meaning. If two labels have identical user feedback and operability, combine them unless the project needs to distinguish them.

## State operability

For each relevant state, identify which controls are enabled, disabled, or absent; where focus remains; and what repeated activation does. Distinguish an action that is impossible, unsafe, not authorized, or merely pending. Do not present a disabled control without a perceivable explanation when the reason is not clear.

Specify whether a pending action can be cancelled or interrupted. If cancellation cannot reverse a side effect already sent, say what result remains authoritative and how the user will learn it. After interruption, make the next safe action available without requiring the user to guess.

## Apply patterns proportionately

Use the consuming project's conventions for navigation, selection, forms, validation, dialogs, menus, asynchronous actions, empty and loading views, and notifications. Check that each pattern defines entry, exit, focus, dismissal, and repeated-action behavior where those affect the user.

- **Navigation**: state the destination, preserved context, and return path when relevant.
- **Selection**: identify whether selection is single or multiple, how it is announced, and what happens when the selected item disappears.
- **Forms**: identify validation timing, error association, preserved values, and how correction returns to an actionable state.
- **Dialogs and menus**: define opening, keyboard navigation, escape or dismissal behavior, focus restoration, and whether dismissing commits anything.
- **Loading and empty views**: distinguish no results from results that have not arrived, and provide the next useful action when one exists.
- **Notifications**: state their purpose, audience, announcement behavior, and whether they persist or require action according to product needs.

## Confirmation, cancellation, and undo

Choose safeguards based on consequence, reversibility, and the user's ability to inspect the result. Do not add a confirmation step to every action. For a consequential action, identify what is being changed, who can authorize it, and whether cancellation is still possible. For a reversible action, explain the undo result, scope, and conditions using the project's actual guarantees. Never promise restoration beyond what the product can provide.
