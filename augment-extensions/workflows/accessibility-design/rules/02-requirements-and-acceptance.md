# Requirements and Acceptance Criteria

Bring accessibility needs into the product brief and design acceptance criteria. Do this before a component, visual direction, or interaction contract makes a later change expensive.

## Trace each need to a design decision

Use a traceable chain:

1. Name the user task and relevant context.
2. Identify the access need or barrier using a project source, applicable standard, or explicitly marked question.
3. Record the design response or alternatives under consideration.
4. State an observable acceptance criterion.
5. Identify how and when the criterion will be checked, by whom, and with what evidence.

Do not use a broad requirement such as "make it accessible" as the only acceptance condition. Do not imply that citing a WCAG criterion, selecting a design-system component, or passing an automated scan proves the full experience works for every person.

## Write checkable criteria

Describe observable behavior in the relevant state and context. A useful format is: "Given [project condition], when [person performs an action], then [observable outcome]." Name the project target or policy when the criterion depends on it. Include content and state requirements, not only visual appearance.

For a form, for example, a project may need criteria for instructions before entry, labels, required values, error identification, correction suggestions when applicable, preservation of entered data, confirmation, and recovery. The specific behavior must come from the actual task, policy, and owner decision.

For a web project adopting WCAG 2.2, [3.3.1 Error Identification (Level A)](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) concerns automatically detected input errors: the item in error is identified and the error is described in text. Check the normative text and its applicable scope. Translate it into the project's form behavior instead of copying a generic criterion into every feature.

## Keep unknowns visible

Do not silently convert a plausible idea into a requirement. Label a proposal as provisional, name the decision owner, state what evidence or policy is needed, and record what work depends on the answer. If no owner can resolve it before implementation, document the risk and escalation path under project policy.

## Plan evidence with the requirement

Choose a proportionate verification method while the acceptance condition is written. Depending on the behavior, this may include a design walkthrough, content review, contrast measurement under the adopted method, keyboard interaction, text resizing and reflow, platform inspection, assistive technology, or disabled participant review. Record which method can and cannot establish the requirement. A plan is not a result; leave unperformed work marked planned or unverified.
