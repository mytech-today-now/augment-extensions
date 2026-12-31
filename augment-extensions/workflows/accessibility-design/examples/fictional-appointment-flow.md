# Fictional Appointment Request Flow

This fictional example shows how a team might keep questions, requirements, and planned checks connected. It contains no real user research, approved product requirement, test execution, evaluation, or conformance result.

## Scope

- Product: fictional appointment request form.
- Task: choose an available time, provide contact information, and review the request.
- Project accessibility policy, platform, standard, target, and owners: unresolved in this example. A real team must obtain these from its project records and owners.
- Evidence about affected people and contexts: none is represented here. The questions below are prompts for project discovery, not claims about users.

## Questions before committing to a design

| Question | Why it affects design | Owner or evidence needed |
|---|---|---|
| Which people, input methods, devices, languages, and environments are in scope? | The selection, form, and confirmation need to support the actual task contexts. | Product owner and appropriate research plan. |
| Is a web or native platform being designed, and which accessibility requirements apply? | The applicable standard and platform behavior depend on the project. | Product and accessibility owners. |
| Does any appointment expire or require a time-limited response? | Timing can affect task completion and error recovery. | Product requirement and policy owner. |
| Which existing component and design-system patterns apply? | Reuse should preserve known interaction and content contracts. | Design-system owner. |

## Candidate criteria for discussion

These are proposed examples for a fictional design review. A real team would change them to match its evidence and requirements.

1. Given the appointment time choices in the prototype, when a reviewer follows the project-selected keyboard path, then each available choice has an ordered focus position and a visible focus state. Planned check: prototype review after the project selects its platform and expected input behavior.
2. Given a form field with an automatically detected input error, when the design shows the error state, then the affected field and its correction guidance are described in text. Candidate web reference: WCAG 2.2 Success Criterion 3.3.1, Error Identification (Level A), after the project confirms that version and criterion are in scope.
3. Given the selected appointment time, when the summary state is shown, then the selection has a visible cue in addition to color. Planned check: review the design's selected and error states against the project's adopted visual requirements.
4. If the project adopts WCAG 2.2 Success Criterion 1.4.10, Reflow (Level AA), then the team checks the normative viewport conditions and the exception for content that requires two-dimensional layout for use or meaning. The example contains no such check or result.

## Handoff and review plan

- Provide field labels, instructions, error text, selected-state content, and confirmation content with the design artifact.
- Document selection, validation, loading, failure, and confirmation states only after the product owner confirms which states exist.
- Link each criterion to its product requirement and selected component when those project decisions are available.
- Plan keyboard and text-adjustment review for the selected prototype or implementation environment. Add assistive technology and disabled participant review according to the adopting project's process.
- Record outcomes only after the checks occur. All checks in this example are planned, not performed.

## Limitations

The example does not establish the application's requirements, make assumptions about users, identify all accessibility considerations, or show that a criterion is met. It demonstrates record structure only.
