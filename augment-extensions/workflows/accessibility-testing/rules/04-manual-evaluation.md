# Manual Evaluation

Manually exercise affected flows where behavior, content, presentation, or user context needs human judgment. Select checks that apply to the UI and project requirements.

## Prepare the Evaluation

Use an approved environment and reproducible starting state. Identify the exact flow, test data, platform, browser or user agent, viewport, input method, and assistive technology combination. Follow project procedures for supported tools. If a needed combination is unavailable, mark it blocked or not run and record why.

Complete the affected user task instead of checking isolated controls only. Verify entry, changes of state, errors, recovery, completion, and the next expected action.

## Check Applicable Behavior

For the changed flow, evaluate the applicable items:

- **Keyboard and focus:** Operate controls with supported keyboard commands. Check focus order, visible focus, focus movement, focus trapping, restoration, and whether essential actions work without a pointer.
- **Semantics and names:** Confirm controls expose a role, state, value, and accessible name that identify their purpose and current state. Check headings, landmarks, reading order, and labels where relevant.
- **Forms and error recovery:** Check instructions, required fields, error identification, error association, correction suggestions, preserved input, and the ability to recover from invalid or interrupted submission.
- **Dialogs and dynamic updates:** Check how a dialog opens and closes, where focus moves and returns, how new content is announced, and whether status or error messages are perceivable without unexpectedly moving focus.
- **Zoom, reflow, and text:** Use the project's applicable viewport, text resize, spacing, and reflow conditions. Check clipping, overlap, obscured controls, reading order, and loss of content or function.
- **Contrast and visual presentation:** Check applicable text and non-text contrast requirements using the project's target. Verify that color is not the only way information, state, or errors are communicated.
- **Motion preferences:** Check whether relevant animation or motion responds to supported user preferences and does not block or disrupt the task.
- **Media alternatives:** For media in the changed flow, review applicable captions, transcripts, audio description, and other alternatives against project requirements.
- **Pointer and touch alternatives:** Check alternatives for dragging, complex gestures, pointer cancellation, target use, and other input demands when the change introduces them.
- **Screen readers:** Where available, test with combinations supported by the project. Verify task flow, names, roles, states, instructions, errors, and dynamic feedback. Record the specific assistive technology and version.

Do not mark an item as passed just because it appears in this list. A check may be not applicable to the changed flow, platform, or project target. Record that decision with a reason.

## Involve People Appropriately

Use knowledgeable evaluators and project-supported assistive technology procedures. When the project includes people with disabilities in evaluation, follow its recruitment, accessibility, consent, compensation, privacy, and research protocols. A short manual check is useful evidence, but it is not a substitute for a broader project conformance evaluation or user research when those are required.
