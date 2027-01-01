# 05. Keep Exclusions and Metric Integrity Reviewable

Coverage is useful only when the measured scope and tests still represent the behavior the policy is meant to protect. Treat changes to tests, instrumentation, source inventory, denominators, and reports as policy-relevant changes.

## Preserve meaningful test oracles

Do not weaken, delete, skip, or loosen an assertion merely to execute more lines or satisfy a threshold. A test that visits code without checking relevant outcomes may raise a percentage without improving confidence. Review that tests assert observable behavior, important boundaries, error handling, and required outcomes appropriate to the code under test.

Keep a passing unmodified test baseline before interpreting mutation outcomes. Do not suppress failed tests, surviving mutants, or instrumentation errors as if the measurement were complete.

## Make scope and denominator changes explicit

Legitimate exclusions can include generated files, vendored code, declarations, code outside the project's ownership, or paths the selected tool cannot measure reliably. Document the actual reason and effect on each relevant metric. Keep the excluded paths and their contribution visible to reviewers.

Do not exclude code only because it is difficult to test or lowers the reported percentage. Do not narrow source globs, alter branch definitions, remove files from an inventory, change generated-code handling, or select only easy mutants without reviewable justification. Compare the denominator and included-source inventory when a score changes.

If a tool limitation requires an exclusion, record whether the excluded behavior receives other evidence or remains an acknowledged gap. Reassess the decision when the limitation or code scope changes.

## Protect generated evidence

Consume a fresh report from the intended test run and revision. Keep raw output or traceable artifacts so a reviewer can distinguish measured data from a summary. Do not edit, handcraft, replace, or suppress generated results to pass a gate. If report processing or aggregation is configured, review its source and confirm that it preserves failures and exclusions.

A rise in a percentage is not enough to establish progress. Review accompanying changes to assertions, test selection, source scope, instrumentation, denominator, and excluded files.

Before accepting a score change, compare the prior and current:

- Test inventory and assertion behavior for the covered code.
- Included source paths, generated-code rules, and denominator for each measure.
- Tool configuration, instrumentation, test selection, and report revision.
- Exclusions, mutation categories, and reasons for any changed classification.
