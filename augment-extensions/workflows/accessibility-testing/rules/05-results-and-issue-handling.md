# Results and Issue Handling

Report only checks that happened. Keep outcomes, evidence, limitations, and follow-up ownership visible.

## Use Honest Result States

Follow the consuming project's result vocabulary when one exists. Otherwise, use states such as:

| State | Meaning |
|---|---|
| PASS | The named check was performed and met its stated expected behavior for the recorded scope. |
| FAIL | The check was performed and observed behavior did not meet its stated expectation or established criterion. |
| BLOCKED | The check could not proceed because a required environment, decision, permission, or dependency was unavailable. State the reason. |
| NOT RUN | The check was not performed. State the reason and any owner or next step. |
| NOT APPLICABLE | The check does not apply to this flow or platform under the project target. State why. |

Do not use PASS to cover a check that was skipped, unavailable, only partially exercised, or evaluated in a different environment. Keep partial coverage explicit.

## Record Test Evidence

For each meaningful result, report:

- The feature, user flow, state, and scope checked.
- The applicable project requirement or criterion and its standard version, when established.
- The method, tool or assistive technology, and relevant version.
- The platform, browser or user agent, viewport, and environment details needed to interpret the result.
- The actual outcome and supporting trace, screenshot, log, or reproducible observation.
- Limitations, checks not run, and why they could not run.
- A follow-up owner and next action when known.

Keep observations separate from interpretation. A tool finding, human observation, inferred impact, and owner decision are different kinds of evidence.

## Record and Follow Up on Issues

Use the project's severity, priority, disposition, and triage conventions. Do not create a universal severity scale in this module. A useful issue record includes:

- Reproducible starting state and steps.
- Affected flow, component, and user impact.
- A criterion reference when one is established and applicable.
- Observed result and supporting evidence.
- Impact, project-assigned priority, owner, and next action.

Recheck the affected flow after a fix and retain relevant regression coverage. If an issue is deferred or accepted, record the project owner and rationale through the project's normal process.

## Limit Claims to the Tested Scope

A passing subset of checks does not establish broad accessibility or conformance. Do not report that a product passes WCAG because a scanner, checklist, or limited manual test passed. A conformance statement requires the project's approved scope, method, evidence, and accountable review.
