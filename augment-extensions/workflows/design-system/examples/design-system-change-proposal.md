# Illustrative Design-System Change Proposal

This is a self-contained fictional example. It does not prescribe token names, APIs, approval roles, or design values.

## Request

- **Need:** In a fictional service, users overlook short help links next to repeated form fields.
- **Scope:** Review one shared text link role, a field-assistance component, and the repeated form-help pattern.
- **Authoritative source:** To be supplied by the adopting project.
- **Decision owner and review route:** To be supplied by the adopting project.
- **Status:** Proposed. This example records no approval.

## Existing guidance checked

- Existing semantic link tokens and their theme behavior: project owner to identify.
- Existing field description or help component: project owner to identify.
- Existing form guidance pattern and content policy: project owner to identify.
- Applicable accessibility and localization requirements: project owner to identify.

Do not submit this proposal as approved while these project-owned sources remain unknown.

## Token proposal

- **Illustrative identifier:** `text.link.emphasis`
- **Meaning:** A text link that must be recognizable within supporting field content.
- **Value and format:** Use the project's established token format and values. This example assigns none.
- **Theme or mode behavior:** Confirm that the role stays distinguishable in every supported mode and does not rely on color alone.
- **Consumers:** The proposed field-assistance component and any existing consumers discovered during review.
- **Alternatives:** Reuse the current semantic link token, adjust the surrounding content, or propose a separate semantic role if the owner finds a distinct need.
- **Open decision:** The token owner decides whether a new role is warranted.

## Component proposal

- **Illustrative name:** Field Assistance
- **Responsibility:** Present brief supporting information and an optional related action beside or below a form field.
- **Inputs:** Project-defined content, optional action, and any approved presentation variant.
- **States:** Only states applicable to the host form and action. Describe the result and available action for each one.
- **Composition:** Reuse the project's documented text, link, and field foundations.
- **Limits:** Do not use it for validation errors unless the existing form contract explicitly supports that behavior.
- **Open decision:** The component owner confirms API, placement, state ownership, and responsive behavior.

## Pattern proposal

For recurring field help, compare the existing form pattern first. If no suitable pattern exists, describe how a field label, help text, optional related action, and any error message relate. Keep error recovery and user content in the established form and content rules.

## Review and evidence

The adopting project should record the named owner, reviewer, approval status, affected consumers, accessibility checks, content and translation review, test evidence, compatibility decision, and migration need in its own system of record. Any item not reviewed remains open. This sample has no implementation evidence and makes no conformance claim.
