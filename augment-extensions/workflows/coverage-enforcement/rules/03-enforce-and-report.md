# 03. Enforce and Report the Gate

Connect coverage measurement to the consuming project's existing verification or CI process. Use its documented commands, supported configuration, artifact handling, and approval rules. This module does not supply or enforce a command.

## Make the gate reproducible

Run the same approved test and build scope that produces the report. Bind the report to the source revision and configuration used for the run. Keep relevant test selection, source inclusion, instrumentation, environment, and branch policy consistent across comparisons. Document material differences rather than presenting unlike results as a trend.

Use the project's normal gate location so a coverage failure is visible alongside other required checks. Ensure the report is retained as reviewable evidence under the project's artifact and data-handling policy. Do not make a second ad hoc run the only record of a decision if the normal verification path is the required source of evidence.

## Define failure behavior before enabling enforcement

For each gate, specify its measured scope, metrics, thresholds, report freshness, and required test completion. Require a clear non-pass outcome for all of these cases:

- A measured result falls below a configured threshold.
- A required report is absent, empty, unreadable, malformed, or belongs to a different revision or source scope.
- The configuration is missing, malformed, or invalid, or the configured tool, provider, instrumentation, or inventory is unsupported.
- Tests, instrumentation, or measurement fail before trustworthy results are produced.
- Required source files or result categories are missing from the report.

Use the consuming project's established outcome terms. A measurement failure may be recorded as FAIL or NOT RUN, depending on that policy, but it is not a pass. Do not reuse a stale report, substitute a partial report, or treat a skipped measurement as meeting a threshold.

## Make failures actionable

Where the selected tool permits, report the metric, measured value, threshold, source scope, denominator, revision, and missing or failed evidence. Give a useful next action, such as checking the current report path, validating the configured inventory, or reviewing the affected tests. Avoid messages that say only "coverage failed" or suggest lowering the target without reviewing the policy.

Keep measurement and policy output distinguishable. The tool report says what was measured. The gate says which project rule was applied and whether the evidence met it. Reviewers need both to understand a failure or pass.

## Treat a pass as limited evidence

A passing gate means only that a valid measurement for the recorded scope met the configured rule. It does not show that every requirement was tested, assertions were meaningful, all risks were addressed, or the software is safe to release. Report coverage alongside other required verification evidence and keep the consuming project's release decision process in force.
