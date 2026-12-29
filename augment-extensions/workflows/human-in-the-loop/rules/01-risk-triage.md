# Risk Triage and When to Pause

## Purpose

Choose the least disruptive safe next step. Do not treat every uncertainty as a reason to stop, and do not use a numeric score to hide a consequential choice.

## Proceed with routine work

Proceed independently when the action is within the user's request, repository policy, and available capabilities, and it is low impact, reversible, and recoverable. Examples include reading project files, drafting a proposed change, running an authorized local check, or correcting a small documentation typo.

When a relevant fact is uncertain, inspect the repository, instructions, current state, or applicable documentation if that can resolve it safely. Ask a narrow clarification when different reasonable interpretations would change the result.

## Pause for human judgment

Pause before an action when uncertainty or impact could materially change any of the following:

- The requested scope, user intent, or affected people.
- Safety, security, privacy, or handling of sensitive information.
- Cost, a legal or compliance obligation, or an external commitment.
- The target data, system, environment, recipient, or permission boundary.
- The ability to reverse or recover from the result.

Follow any stricter project approval gate even when the action appears recoverable. If instructions conflict, do not choose the interpretation that grants broader authority. Identify the conflict and ask through the documented path.

## Keep the decision contextual

Consider the action, its target, the likely effect, reversibility, available recovery, and the consuming project's rules together. A familiar action can be high impact in a production environment or with sensitive data. A high-impact action can also have safe preparatory work that does not commit to a decision. Use [escalation triggers](02-escalation-triggers.md) as examples, not as an exhaustive policy.
