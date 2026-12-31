# Components and Content

Check the component with content that changes its shape. A layout that fits short placeholder text may fail with translation, user input, larger text, a missing value, or an error message.

## Navigation

- Keep essential destinations and actions available at every supported width.
- If a compact menu replaces visible navigation, provide a labelled, keyboard-operable control with a visible state. Preserve focus and reading order when it opens or closes.
- Do not make hover the only way to reveal navigation or actions.
- Check long navigation labels, active states, nested items, and browser zoom before reducing spacing or hiding labels.

## Forms

- Keep labels, instructions, fields, errors, and submit actions associated and in a predictable reading order as columns stack or wrap.
- Ensure errors and helper text can wrap without overlapping controls.
- Test the longest expected field label, validation text, and user value, plus empty and disabled states.
- Do not place an essential submit action outside the reachable area of a short viewport or on-screen keyboard.

## Cards, Lists, and Dense Data

- Keep headings, status, and primary actions identifiable when cards wrap into fewer columns.
- Avoid fixed card heights that clip variable text. If a line is truncated, provide a keyboard-accessible way to reach the complete value.
- Preserve table semantics and header relationships when a data table changes presentation.
- If two-dimensional comparison must remain, place intentional horizontal scrolling on the smallest suitable, clearly named region. Make the region reachable by keyboard, keep a visible scroll affordance, and preserve access to row and column context.
- Do not hide required columns or actions without an equivalent, understandable way to reach them.

## Dialogs and Overlays

- Fit the dialog within the available viewport and allow its content to scroll when necessary.
- Keep the title, close action, primary action, and keyboard focus reachable at short heights and when the on-screen keyboard is present.
- Verify that fixed or sticky footers do not cover the last field, message, or action.
- Preserve the background and dialog reading order, focus handling, and close behavior required by the project's component and accessibility rules.

## Images and Media

- Make media fit its container without distorting its aspect ratio.
- Reserve the intended space before media loads when the platform supports it, so nearby content does not unexpectedly shift.
- Use cropping only when the subject and meaning remain intact. Provide a path to the full image or media when cropping could remove important information.
- Verify captions, controls, and alternative text at every layout state where they are needed.

## Variable Content

Include long and translated labels, generated identifiers, user-entered text, missing values, empty results, loading messages, validation failures, and the largest supported content. Avoid clipping, forced single-line text, and ellipses that conceal information without an accessible route to the full value.

## Pass Conditions

- Essential information and actions remain available in every layout state.
- Text can wrap without overlap or loss of its association with the control or record.
- Any intentional scrolling is contained, named, keyboard-reachable, and useful for the content.
- Images and media keep their meaning, controls, and expected space.
