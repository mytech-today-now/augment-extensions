# Evidence and Privacy

State what the review actually inspected and what evidence supports each claim. Test source, execution results, an intermittent failure, and a passing check are different kinds of evidence.

## Record evidence scope

When execution results are supplied or a test is run through an authorized project workflow, record the relevant test or command, revision, environment, outcome, and any limitation that affects interpretation. Use the repository's own terms for passed, failed, skipped, unavailable, or unverified results. A source-only review must not be reported as a test run.

```text
Review scope: inspected test source for the named requirement
Execution: not run
Intermittent failure: not observed in the supplied evidence
```

This small record is illustrative. Use the repository's established evidence format when one exists.

Do not claim that a test passed, failed, or reproduced a defect unless the corresponding execution or reproduction happened and its result is available. Do not turn a plausible flakiness risk into an observed failure. If evidence is missing, say what is unverified.

## Protect sensitive material

- Follow the consuming project's rules for handling test data, logs, screenshots, and review records.
- Use synthetic data in examples. Do not copy real secrets, customer records, credentials, or private output into findings.
- Redact or summarize sensitive evidence while retaining enough context for an authorized reviewer to verify the claim.
- Do not run tests against live or destructive targets as part of a static review. Any execution follows the consuming project's authorization and environment requirements.

Keep evidence specific enough to support human validation, but no more detailed than the project's privacy rules allow.
