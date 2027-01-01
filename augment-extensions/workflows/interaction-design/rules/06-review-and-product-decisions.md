# Review and Product Decisions

## Keep product requirements authoritative

Before specifying details, inspect the consuming project's product requirements, design system, component library, API contract, platform guidance, and accessibility baseline. Apply them where they govern the interaction. Do not replace a project decision with a generic example from this module.

When a required value is missing, record the question, the responsible owner or decision source if known, and which behavior depends on the answer. Do not invent retention periods, permission rules, confirmation requirements, retry limits, timeouts, notification wording, or recovery guarantees.

## Review a transition matrix

For each transition in scope, confirm that a reviewer can answer:

- What does the user want to accomplish, and where does the interaction begin?
- Which event and guard apply, and what happens if the guard fails?
- What observable state follows, and which controls remain operable?
- What feedback identifies the state, and is it available to keyboard and assistive-technology users?
- What side effect occurs, and what prevents it from happening accidentally or twice?
- How do failure, dismissal, cancellation, retry, or undo work when applicable?
- Which product decisions remain unresolved and who must supply them?

If any answer changes the side effect, user data, authorization, or ability to recover, resolve that decision before implementation or keep the dependent action safely unavailable.

## Derive acceptance checks from behavior

Turn important table rows into checks. Include successful completion, relevant validation failures, delays or failures, duplicate activation, cancellation, and undo when those paths exist. Check visible feedback, keyboard and focus behavior, announcements, and reduced motion as appropriate to the project.

Use the project's real test and review tools. Prefer behavior checks over assertions that a phrase merely appears in a file. Keep synthetic examples separate from evidence about a consuming product. Report manual, automated, browser, assistive-technology, and device checks as separate evidence types.

## Record limits truthfully

Mark a path as not applicable only when the interaction cannot reach it. Mark a path as not verified when no suitable evidence exists. A passing unit test, mock, or static review does not prove behavior in a real browser, assistive technology, device, or external service unless that environment was used.
