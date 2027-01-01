# Review Evidence and Maintain the Strategy

## Purpose

Report observed results accurately, explain their limits, and keep the testing approach current as the change evolves.

## Use explicit outcomes

Use the consuming project's result vocabulary when it is defined. Otherwise distinguish:

- **Passed**: The stated check ran for the recorded scope and its success conditions were met.
- **Failed**: The check ran and found a failure or did not meet an acceptance condition.
- **Skipped**: A planned check was intentionally not attempted. Record why and who accepted or owns the gap under project policy.
- **Unavailable**: The required tool, service, environment, permission, or input was not available, so the check could not run as intended.
- **Unverified**: The behavior or claim has no confirming evidence in the recorded scope, even if related checks passed.

Do not describe skipped, unavailable, or unverified work as passed. Do not silently convert an inconclusive run into a success. Separate a product failure from a test harness or environment failure when evidence supports that distinction, and retain enough detail for the responsible owner to decide what to do next.

## Tie claims to evidence

For each material claim, record what ran or what human activity occurred, what behavior it covered, the software revision or build, the environment, relevant data conditions, dependency substitutions, the result, and any limitations. Include the actual command or test identifier and a concise output reference when available. Identify the performer and reviewer according to project policy.

Do not claim the whole system works because one path passed. Do not treat a source test as proof of an installed package, hosted service, production environment, manual exploration, or approval. Keep evidence claims within the boundary that was actually exercised. Store logs and artifacts only through the project's approved process and remove secrets or sensitive data.

## Revisit the strategy

Replan when a later edit changes the tested behavior, data shape, dependency version, configuration, integration boundary, environment, or acceptance condition, or otherwise makes prior evidence stale. New failures, incidents, threat information, user feedback, or operational constraints can also make the original rationale incomplete. Identify which results remain applicable and which need rerunning or human review.

When work is handed off or accepted, summarize covered risks, untested areas, known substitutions, unresolved failures, and follow-up owners. Keep the strategy alongside the project's existing change or release record. Do not create a new approval or exception process in this module; follow the consuming project's process.
