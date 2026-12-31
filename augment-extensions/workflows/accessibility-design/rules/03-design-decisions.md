# Accessible Design Decisions

Review the parts of a design that carry meaning or let someone complete a task. Decide which checks apply using project requirements, the actual platform, and the content in scope.

## Structure, reading order, names, and labels

- Keep the information hierarchy and task sequence understandable when presentation changes or content is read linearly.
- Name actions and controls by their purpose. Specify headings, field labels, instructions, status text, and text alternatives as content requirements when needed.
- Do not rely only on shape, position, color, sound, or gesture to explain an action.
- Record which information is essential, optional, repeated, or available in an alternate form.

For web content, WCAG 2.2 includes [1.3.1 Info and Relationships (Level A)](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html), [1.3.2 Meaningful Sequence (Level A)](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html), and [1.3.3 Sensory Characteristics (Level A)](https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics.html). Confirm the project's target and whether a criterion applies to the content being designed.

## Visual presentation and text

- Identify required contrast for text, essential visual information, control boundaries, focus indicators, and states using the project's target and measurement method.
- Pair color with another visible cue or text where meaning or state must be distinguished.
- Preserve user ability to resize text, adjust spacing, and read content as available space changes. Check for clipping, overlap, hidden controls, and loss of sequence or function.
- Work with content and responsive guidance before fixing layout to one viewport, language, or text length.

For web content, [WCAG 2.2 1.4.3 Contrast (Minimum) (Level AA)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) applies to text and images of text. It has defined exceptions, including a different threshold for large text, incidental text, and logotypes. [1.4.11 Non-text Contrast (Level AA)](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) covers visual information needed to identify user interface components and states and graphical objects needed to understand content. It excludes inactive components, appearances controlled by the user agent and not modified by the author, and essential graphical presentations. Do not apply a numeric threshold without checking the criterion's scope and exceptions.

[WCAG 2.2 1.4.10 Reflow (Level AA)](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) specifies vertical content at a width equivalent to 320 CSS pixels and horizontal content at a height equivalent to 256 CSS pixels, with an exception for parts that require two-dimensional layout for use or meaning. Check the normative conditions and exception for actual content rather than treating all horizontal scrolling alike. The [responsive-design workflow](../../responsive-design/README.md) covers layout decisions and content variation in more depth.

## Input, keyboard, and focus

- Identify every action, its available input methods, the expected sequence, and any time or precision demands.
- Specify keyboard operation, visible and unobscured focus, focus order and return, cancellation, error recovery, and persistent state where applicable.
- Consider pointer, touch, voice, switch, magnification, and assistive technology paths that are relevant to the product and task. Follow native platform behavior where the project requires it.
- Include disabled, selected, expanded, loading, success, and error states only when they exist in the design, and describe how each state is perceived.

For web content, WCAG 2.2 includes [2.1.1 Keyboard (Level A)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html), with an exception for functions that depend on the path of a movement rather than only its endpoints, and [2.4.7 Focus Visible (Level AA)](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html). WCAG 2.2 added [2.4.11 Focus Not Obscured (Minimum) (Level AA)](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html). This minimum requires that author-created content does not entirely hide the focused component; partial obscuring may remain. Check the criterion's user-reveal condition and other applicable details in the normative text for the adopting project's version.

Use the [interaction-design workflow](../../interaction-design/README.md) for transition tables, feedback, asynchronous states, and recovery behavior. This module makes the relevant access needs and acceptance evidence explicit.

## Motion, timing, and sensory presentation

- Identify automatic movement, animation, flashing, sound, video, time limits, and transitions that may distract, trigger symptoms, obscure content, or prevent completion.
- Decide whether motion can be reduced, paused, stopped, or avoided under the project's platform behavior and policy.
- Preserve control over time-limited tasks where required. Record any essential timing or motion rationale and its owner.
- Provide planned captions, transcripts, audio description, or other media alternatives when the content and project requirement call for them.

For web content, [WCAG 2.2 1.2.2 Captions (Prerecorded) (Level A)](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html) concerns prerecorded audio in synchronized media, with a specific exception when the media is a clearly labeled alternative for text. Verify applicability and other alternatives against the project target.

## Cognitive load, forms, and localization

- Use direct language, predictable patterns, meaningful instructions, and a manageable amount of simultaneous information for the task.
- Explain unfamiliar terms and abbreviations when the intended audience needs that context. Keep navigation and controls consistent where consistency supports the task.
- For forms, specify labels, input purpose, required values, constraints, error timing, corrections, review, confirmation, and recovery from failure or interruption.
- Plan for translated or user-generated text, language and direction changes, date and number formats, captions, and content expansion where relevant.
- Review how shared tokens and components encode focus, status, error, motion, and text behavior. Follow the project's design-system source of truth.

Do not assume one cognitive style, translation strategy, assistive technology, or user preference. Record alternatives and owner decisions when user research or platform requirements are needed.
