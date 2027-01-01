# Accessible Input and Focus

## Use the project's accessibility baseline

Before changing an interaction, inspect the consuming project's named accessibility standard, component guidance, and platform conventions. Record the source and version the project actually uses. If there is no documented baseline or a requirement is unclear, identify the gap for an authorized owner instead of claiming conformance or inventing a policy.

## Preserve semantic and keyboard operation

Use the semantic control that matches the action. Verify that it exposes an accessible name, role, value, and state appropriate to the platform. If a custom control is required, document how it supports keyboard input, focus, activation, and state communication using the project's component rules.

For each keyboard path, identify how a user reaches the control, activates it, moves through composite controls, dismisses overlays, and returns to the previous context. Focus must be visible and must not move unexpectedly. When a dialog or menu opens, moves focus, closes, or removes its trigger, define where focus goes next and how it is restored.

## Include non-keyboard input where relevant

When the product supports pointer, touch, switch, voice, or other input, verify that the action and feedback remain available through the supported methods. Do not require hover, a precise gesture, or a color difference as the only way to discover or use a control. Follow platform-specific conventions rather than forcing identical controls across web, desktop, and mobile.

## Announce meaningful changes

For asynchronous results, validation failures, selection changes, or other updates that are not otherwise apparent to assistive technology, including a screen reader, specify what is announced and when. Preserve a useful reading and focus order. Do not move focus to a status message solely to announce routine progress unless the project pattern requires that behavior.

## Respect motion preferences

Check the consuming project's reduced-motion behavior. Remove or simplify nonessential movement while preserving the final state, task progress, and control availability. Do not require animation to reveal an error, confirm completion, or communicate a new state.

## Check the implemented path

For each applicable path, use the project's supported automated and manual checks:

- Complete the task using only a keyboard and confirm each control is reachable and operable.
- Dismiss dialogs and menus, then confirm focus returns to the expected control or context.
- Check that meaningful asynchronous updates and validation errors are announced without stealing focus.
- Enable the supported reduced-motion preference and confirm the final state and controls remain available.
- Use the project's adopted assistive-technology and platform checks for the affected controls.

Record what was actually checked. Source markup or an automated scan alone does not establish complete conformance.
