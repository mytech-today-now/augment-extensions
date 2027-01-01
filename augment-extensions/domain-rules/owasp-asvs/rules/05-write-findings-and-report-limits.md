# 05. Write findings and report limits

## Purpose

Give owners enough verified detail to understand, reproduce, prioritize, and address a confirmed issue without overstating what the review established.

## Write actionable findings

For a confirmed finding, record:

1. **Title and reference:** a concise issue title and the version-qualified ASVS reference or selected release section.
2. **Affected surface:** a verified path, component, route, operation, or configuration location from the reviewed revision. If no stable line number exists, identify the function or surface precisely.
3. **Observed evidence:** what was inspected or observed and the relevant behavior. Separate facts from inference.
4. **Security impact:** the plausible effect in the consuming project's context, including relevant preconditions and affected data or trust boundary.
5. **Verification detail:** safe reproduction or test evidence when available, with environment and whether the action was actually performed. Do not claim a live or production test without doing one.
6. **Recommendation:** a practical control or decision to consider. Avoid prescribing a framework or architecture without project context.
7. **Uncertainty and ownership:** assumptions, unavailable evidence, potential alternatives, and a follow-up owner if the result needs confirmation.

Do not label an unverified concern as a confirmed defect. Record risks, assumptions, and improvement suggestions separately from **Finding** results.

## Keep severity and priority contextual

- Use the severity method required by the project only when its inputs and definitions are available. Record the method and evidence used.
- Consider exposure, required access, affected data and operations, exploit preconditions, impact, and existing controls. State uncertainty where those facts are unknown.
- Do not invent a universal score, infer severity from an ASVS level, or claim that a standard supplies a finding's priority.
- Keep remediation priority and operational urgency distinct from technical severity when the project uses separate concepts.

## Summarize review coverage honestly

The summary should state the selected version and level, scope, methods, evidence examined, confirmed findings, unresolved evidence, not-reviewed items, exclusions, and limitations. If counts or percentages are useful, define the denominator and treatment of **Not applicable**, **Needs evidence**, and **Not reviewed**. Never present a completion percentage as proof of security or compliance.

State clearly whether the work was implementation review, tests, dynamic testing, penetration testing, production verification, or a formal assessment. Name tests actually run and separate them from tests recommended but not run. A checklist result does not certify an application or replace decisions by the system's owners.

For a synthetic record, see the [finding example](../examples/finding-record.md). It is format guidance only, not a real finding or a severity recommendation.
