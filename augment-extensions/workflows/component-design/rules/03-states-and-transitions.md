# States and Transitions

## Select states from responsibilities

A state matters when it changes what a user can perceive or do, what a consumer must provide, or what happens next. Identify applicable states from actual component responsibilities. Candidate states include initial or default, selected, focused, hovered, pressed, disabled, loading, empty, success, and error. This list is a prompt for consideration, not a required checklist.

Do not add a loading state to a component that does not own or expose asynchronous work. Do not add success or error merely to mirror a visual pattern when the outcome belongs to a parent. A state name without observable behavior is not a complete contract.

For each applicable state, record:

- The owner and source of truth.
- The initial condition and the event or input that enters the state.
- Any guard or validation rule and where it comes from.
- What changes visibly and what must be announced.
- Which controls remain available and how repetition behaves.
- Whether the state persists, and for how long or until which event.
- The exit transition, recovery action, and any unresolved policy.

Separate persistent component state from transient focus, hover, and pressed presentation. Define the platform behavior when those interaction states are handled by native controls.

## Record meaningful transitions

Use a compact table for each interaction with more than one outcome:

| Current state | Event | Guard | Next state | Feedback and available actions | Side effect and recovery |
|---|---|---|---|---|---|
| [State] | [User or system event] | [Condition and authority] | [State] | [Visible or announced response] | [Effect, retry, cancel, or recovery] |

Include invalid input, unavailable actions, repeated activation, asynchronous completion, failure, cancellation, dismissal, and recovery only where the component can encounter them. State when a transition is owned by a parent or service. Do not imply that a remote operation was cancelled or reversed unless the product guarantees it.

## Define precedence and invalid combinations

Describe how simultaneous inputs or states resolve. Examples include selected plus disabled, loading plus changed input, an error plus an empty result, or a public mode that conflicts with a supplied value. State which source wins, whether the combination is valid, and what users and consumers observe.

Do not silently normalize values when the result affects product meaning. Define validation or a safe visible fallback using the consuming project's policy. Identify values that must be rejected before the component receives them and values it must handle defensively.

## Specify asynchronous boundaries when applicable

When the component owns or exposes asynchronous work, document the pending signal, which actions remain available, duplicate activation behavior, cancellation semantics, and how stale or out-of-order responses are handled. Define success, failure, retry safety, preservation of user input, and recovery. Assign persistence and request ownership to the project layer that actually controls them.

If the component only displays asynchronous state provided by a parent, say so. Define the input values and resulting presentation without claiming that the component starts, retries, cancels, or persists the operation.

## Validate the state model

Review the state table against supported use cases. Remove states with no distinct behavior. Add an edge case when it reveals an ownership or recovery gap. Acceptance checks should cover relevant transitions and invalid combinations using the consuming project's real tools. A written model or synthetic example is not evidence that an implementation behaves as described.
