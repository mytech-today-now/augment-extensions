# Verify, Close, and Prevent

## Verify the intended behavior

Revisit the original expectation and evidence after remediation. Confirm the changed behavior in the affected user journey and the relevant screens, components, content, interaction states, breakpoints, locales, platforms, and supported versions. Check that the work addresses the observed condition without removing approved behavior or creating a new mismatch nearby.

Use this short closure sequence:

1. Compare the result with the current authorized source and recorded disposition.
2. Check the affected journeys, states, platforms, and local accessibility expectations.
3. Record each check and its result, including skipped or unavailable checks.
4. Link the current evidence and record any residual uncertainty before changing status.

Choose checks from local product and engineering policy. Depending on the change, they may include design-source review, code inspection, component or content tests, accessibility evaluation, keyboard and assistive-technology checks, zoom or reflow, responsive testing, interaction-state checks, visual comparison, or regression review. Do not imply that every check is required for every finding. Record the checked scope and any skipped or unavailable check.

Keep evidence types distinct. A source diff does not prove behavior in a running product. A screenshot of one state does not prove other states. Automated checks and human review answer different questions. When a real browser, device, screen reader, user study, or hosted environment was not used, state that boundary accurately.

## Close only with evidence

Before marking a record closed, link the current change or decision and describe what was verified. Include evidence for relevant states and affected platforms, the check result, date or revision when available, and remaining limitations. A ticket marked done without evidence is insufficient. If a check is blocked, leave the finding in the locally appropriate verification-pending state or record the authorized exception. Do not report skipped evidence as a pass.

For an accepted exception, verify that the recorded scope and known impact still match the product. Reopen or revisit it only under a trigger defined by local policy or the recorded decision. Do not add an automatic expiration date.

## Feed learning back into the product

Look for a small preventive change supported by the evidence: clarify an authoritative pattern, improve a component contract, update obsolete content, make an exception discoverable, add a review prompt, or identify the decision owner. Route the change through the consuming project's normal process. Avoid new rules or components when a clear existing source already solves the recurrence.

Review patterns in completed and unresolved records at a cadence set by the local team. Use recurrence or resolution counts only when the data source, review period, denominator, and coverage are available. Counts, scores, and closure rates are proxies. They do not prove user impact, design quality, or audit completeness. Do not propose measurements the team cannot collect responsibly.

## Review the record as well as the product

Check that each record distinguishes facts from hypotheses, cites current sources, preserves uncertainty, identifies local decision authority, and links remediation and verification. Update stale evidence when the product evolves. Preserve decision history, including why a previous difference was kept. These habits help the team learn without treating every variation as debt.
