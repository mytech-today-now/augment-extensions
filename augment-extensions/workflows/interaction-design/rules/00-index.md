# Interaction Design Workflow Index

Use this workflow to make user-facing behavior explicit before implementation or review. Describe what a person can observe and do. Keep product policy, visual design, and implementation technology grounded in the consuming project.

## Working sequence

1. **Set context.** Name the user goal, entry condition, affected data or view, and applicable project requirements.
2. **Model behavior.** Record relevant states, events, guards, transitions, outcomes, and side effects. Use [Model and transitions](01-model-and-transitions.md).
3. **Choose applicable states and patterns.** Identify available actions in each state and decide how navigation, forms, menus, asynchronous work, destructive actions, or undo behave. Use [States and patterns](02-states-and-patterns.md).
4. **Define feedback.** Explain what the user sees or hears, when it occurs, when it ends, and how interruption works. Use [Feedback and motion](03-feedback-and-motion.md).
5. **Check access and input.** Specify semantic controls, keyboard operation, focus, announcements, touch or pointer behavior, and reduced motion when relevant. Use [Accessible input and focus](04-accessible-input-and-focus.md).
6. **Handle time and failure.** Cover delayed, failed, repeated, stale, cancelled, and concurrent actions. Use [Async failure and recovery](05-async-failure-and-recovery.md).
7. **Review evidence and open decisions.** Use [Review and product decisions](06-review-and-product-decisions.md) and the [interaction specification template](../examples/interaction-specification-template.md).

## Minimum interaction record

For each meaningful interaction, record:

- User goal and initial observable condition.
- Triggering event and any validation or guard.
- Next observable state and the feedback that identifies it.
- Side effect, if any, and its authority or confirmation source.
- Recovery, cancellation, retry, dismissal, or undo behavior when applicable.
- Accessibility, input, and acceptance checks that apply to the action.

Do not add a state merely to fill in a template. A status that cannot change an available action, user feedback, outcome, or recovery may not need its own row.

## Rule map

- [01. Model and transitions](01-model-and-transitions.md)
- [02. States and patterns](02-states-and-patterns.md)
- [03. Feedback and motion](03-feedback-and-motion.md)
- [04. Accessible input and focus](04-accessible-input-and-focus.md)
- [05. Async failure and recovery](05-async-failure-and-recovery.md)
- [06. Review and product decisions](06-review-and-product-decisions.md)

## Example map

- [Fictional profile save](../examples/profile-save-flow.md): validation, success, pending feedback, and a recoverable request failure.
- [Fictional reversible archive](../examples/reversible-archive-flow.md): dialog dismissal, focus handling, reversible side effect, and undo.
- [Reusable template](../examples/interaction-specification-template.md): product inputs and checkable acceptance criteria.
