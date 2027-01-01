# Synthetic Example: Applying Visual Principles

This fictional example uses placeholder decisions and synthetic token names. It does not prescribe a layout, token, measurement, font, color, or framework for another project.

## Context

- **Audience and task:** visitors need to find a community workshop and decide whether to register.
- **Purpose:** communicate the workshop details and make registration easy to identify.
- **Artifact:** one responsive event page for a fictional library website.
- **Requirements:** preserve the workshop title, date, access details, and registration action. The project brief identifies registration as the primary action.
- **Preferences:** the communications team prefers a calm, welcoming tone.
- **Existing system:** the fictional project defines `space.content`, `type.heading`, `type.body`, `color.surface`, `color.text`, and `action.primary` tokens. These names are illustrative.
- **Open question:** no approved image has been selected. The design must remain complete without one.

## Application decisions

1. Group the title, date, and access details as one event summary. Reuse the existing content spacing token between the summary and registration section rather than adding a one-off gap value.
2. Use the existing heading and body text roles. Keep the title prominent, make the date easy to scan, and preserve enough room for a long translated workshop title.
3. Apply the project's surface, text, and primary action roles. Pair the action's color treatment with a clear label so its meaning does not depend on color alone.
4. Give the registration action more visual emphasis than secondary information, because the brief names registration as the main task. Keep the same content order in the narrow layout.
5. Do not add an empty image box. If an approved image is supplied later, review its crop, purpose, and text alternative if it conveys information.

## Review plan

- Compare the rendered page with the brief at the supported viewport sizes recorded by the project.
- Use a long title and translated date text to check wrapping and clipping.
- Inspect the action in the states and themes that the project supports.
- Check keyboard focus and the project's required contrast criteria when the interactive implementation is available.

These checks are a plan only. This example does not claim they were run or that the fictional page passed them.
