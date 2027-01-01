# Interaction Specification Template

Copy this worksheet for one meaningful interaction. Replace bracketed inputs with evidence from the consuming project. Delete fields that do not apply and record why. Do not fill gaps with invented product policy.

## Identity and ownership

- **Interaction name:** [Supply from the consuming project]
- **Product area and owner:** [Supply from the consuming project]
- **Platforms and supported input methods:** [Supply from the consuming project]
- **Applicable design system, component, and accessibility references:** [Name the current project sources and versions]
- **Unresolved decisions and decision owner:** [List each unresolved value and who can decide it]

## Goal and entry

- **User goal:** [What is the user trying to accomplish?]
- **Entry point and initial observable state:** [What is visible and available before interaction?]
- **Relevant context and data version:** [Selection, permissions, current record, connectivity, or other inputs]
- **Success outcome:** [What can the user observe when the action is confirmed?]
- **Out of scope:** [Adjacent behavior this specification does not change]

## Inputs, states, and controls

| Relevant state | How the user or system enters it | Visible or announced meaning | Operable controls and repeated-action behavior |
|---|---|---|---|
| [State] | [Event and guard] | [Observable feedback] | [Enabled, unavailable, repeat behavior] |

Include only states that affect observable behavior, available actions, feedback, outcome, or recovery. State names are not a required checklist.

## Transitions

| Current state | Event | Validation or guard | Next state | User feedback | Side effect | Recovery, cancel, retry, or undo |
|---|---|---|---|---|---|---|
| [State] | [User or system event] | [Condition and source] | [State] | [Visible or announced result] | [None or authorized effect] | [Applicable safe path] |

Record where cancellation is possible. Do not imply a remote side effect was cancelled unless the product confirms that it was.

## Feedback and micro-interactions

- **Purpose and trigger:** [Why does feedback occur, and what event starts it?]
- **Visible response:** [What can the user see?]
- **Announcement:** [What should assistive technology announce, if applicable?]
- **Completion condition:** [When is feedback no longer pending?]
- **Dismissal or interruption:** [What happens when the user leaves, dismisses, or changes intent?]
- **Motion treatment:** [Project token or reduced-motion behavior, if applicable]

## Accessibility and input

- **Semantic control and accessible name/state:** [Supply from the project component and platform]
- **Keyboard path and visible focus:** [Entry, activation, movement, dismissal]
- **Focus movement and restoration:** [State where focus goes and why]
- **Pointer, touch, switch, voice, or other input:** [Cover supported methods]
- **Asynchronous and validation announcements:** [Identify meaningful changes]
- **Applicable standard and source:** [Use the current project-selected source; do not claim conformance without assessment]

## Failure, timing, and concurrency

- **Delay and pending behavior:** [Feedback, available controls, and interruption]
- **Invalid input:** [Validation, associated feedback, preserved values]
- **Failed request or connectivity loss:** [Authoritative state and recovery]
- **Repeated activation and side-effect safety:** [Dedupe, coalesce, disable, or safe repeat rule]
- **Stale response or concurrent change:** [Which result is authoritative and how newer input is preserved]
- **Retry, cancellation, compensation, or undo:** [Conditions and product guarantee]

## Acceptance checks

| Path | Given and when | Expected observable result | Check method and evidence |
|---|---|---|---|
| Success | [Initial state and event] | [Next state, feedback, and side effect] | [Test, review, browser, device, or assistive technology] |
| Validation or failure | [Applicable invalid or failed event] | [Error, preserved input, recovery] | [Check method] |
| Interruption or repetition | [Dismissal, cancel, stale result, or repeated event] | [Safe state and no unintended side effect] | [Check method] |
| Accessibility | [Keyboard, focus, announcement, or reduced motion path] | [Expected access and feedback] | [Check method] |

Mark checks as not applicable only when the path cannot occur. Mark them not verified when evidence is missing. Separate automated results from manual or device evidence.
