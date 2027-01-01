# Findings and Disposition

Report a finding when the evidence identifies a meaningful issue or decision for the consuming project. Follow its existing terminology, severity labels, review record, and disposition process.

## Make findings actionable

For each finding, provide the details the local process expects. A useful record normally identifies:

- The test path, case, or assertion and the relevant requirement or behavior.
- Concrete evidence from the inspected test or supplied execution record.
- The likely impact if the test remains as written.
- A practical recommendation that addresses the demonstrated gap.
- Confidence and any uncertainty that could change the conclusion.

Keep the review concise. Do not report every stylistic preference as a defect, create unsupported severity labels, or recommend extra assertions that do not improve confidence.

```text
Test and requirement: identify both
Evidence and likely impact: cite what was inspected
Recommendation: give a practical next step
Uncertainty and disposition: use the project's terms
```

This is a prompt for useful content, not a required report schema.

## Label the kind of statement

Distinguish an **observed test-design gap** from a **plausible risk** and from a **suggestion**. An observed gap is supported by the test or behavior evidence. A plausible risk names a mechanism that could cause trouble but has not been observed. A suggestion is an optional improvement without a demonstrated defect. Use the consuming project's own categories if it defines them.

Do not call a risk a confirmed defect or label a test flaky without intermittent-failure evidence. If requirements or environment details are unclear, mark the conclusion as uncertain and identify the missing source.

## Preserve human disposition

AI-generated findings remain advisory. A qualified person or other authority defined by the consuming project reviews and disposes of them. This module does not approve findings, reject a change, decide an exception, or determine release readiness.
