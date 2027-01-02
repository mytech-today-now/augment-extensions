# Implementation

Apply this rule when code, infrastructure, configuration, generated content, dependencies, or data handling changes a security-relevant behavior. Reuse the consuming project's language, platform, and domain-specific standards rather than copying them into this lifecycle guide.

## Implementation review steps

1. Map each security-relevant change to the requirement or design decision it serves.
2. Check the trusted enforcement point, input boundary, data fields, and failure behavior.
3. Review dependency and generated-code changes that affect trust or artifact contents.
4. Confirm tests and review evidence cover the changed behavior, then record any remaining gap.

## Keep changes connected and reviewable

Map each implemented control to the requirement or design decision it serves. Keep security-relevant changes small enough to review, identify generated or externally supplied material, and make the changed enforcement point visible. If implementation diverges from the reviewed design, record the reason and revisit relevant assumptions and checks.

Use relevant existing coding and domain guidance. For example, follow the project's rules for authorization at the enforcement point, validation at trust boundaries, safe output handling, data minimization, error behavior, logging, and dependency use. The appropriate implementation depends on the consuming system.

## Handle inputs, authority, and data deliberately

Validate untrusted inputs against the receiving operation's expected shape and policy. Enforce access on the trusted side of the boundary. Avoid assuming that UI visibility, client state, network location, or caller-provided identity establishes authorization.

Limit data to the fields and destinations needed for the stated purpose. Keep credentials out of source, generated artifacts, test output, and logs. Use the consuming project's approved secret handling and incident process. Protect error and diagnostic behavior from revealing values that the caller is not allowed to see.

Review dependency and generated-code changes where they affect trust, permissions, data movement, build output, or runtime behavior. Determine who supplies and updates the dependency, what the change brings into the artifact, and what project-defined checks or review apply. Do not infer trust from a package name or generator label.

## Capture evidence

Record the code, configuration, dependency, or generated artifact reviewed, plus the checks and reviewers actually involved where required by project process. Keep sensitive evidence in the approved system and access boundary. Do not put real secrets or customer records into this module's examples or into ordinary test artifacts.

## Handoff

Identify which requirements and design decisions the implementation touches, what changed, and which tests can observe the intended behavior. Carry incomplete controls and changed assumptions into testing. Follow workflows/secrets-hygiene when credential inventory or exposure handling needs deeper treatment.
