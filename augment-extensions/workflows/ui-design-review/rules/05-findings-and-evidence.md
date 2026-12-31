# Findings and Evidence

Make each review entry precise enough for another reviewer to understand, reproduce, and disposition. Distinguish facts from interpretation and use the consuming project's severity and status vocabulary when it exists.

## Classify the concern

- **Defect:** A reproducible behavior or presentation contradicts an applicable requirement or causes a demonstrated user task failure.
- **Recommendation:** A focused improvement that supports a user goal but is not a stated requirement or reproduced failure.
- **Risk:** A plausible impact that depends on an unverified condition or incomplete evidence.
- **Question:** A missing or conflicting decision that an authorized owner needs to resolve.

Do not use severity for style preference. If the project has no severity scale, report impact in plain language and do not invent a ranking system. If a concern cannot be reproduced, do not report it as a confirmed defect.

## Include the evidence and next step

For each finding, record:

- **Type and area:** defect, recommendation, risk, or question; identify the route, component, journey step, and state.
- **Artifact and revision:** the build, prototype, screenshot, source, or other item inspected.
- **Observation:** the input or state, steps to reproduce where applicable, environment, and result.
- **Reference:** the applicable user goal, requirement, design-system entry, platform rule, or accessibility target. If none is available, say so.
- **Impact and uncertainty:** the affected user task and what is known, assumed, or unverified.
- **Correction:** a focused change that fits established product patterns and platform constraints.
- **Regression check:** an observable assertion or repeatable manual path that would catch the issue again.
- **Disposition:** project-defined status or a clear label such as needs human review or unresolved question.

Keep observations factual. Quote only the minimum content permitted by project policy. Avoid screenshots or copied user data when a safe locator, state description, or synthetic reproduction is enough.
