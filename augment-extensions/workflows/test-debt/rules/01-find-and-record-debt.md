# Find and Record Test Debt

## Start from project evidence

Read the consuming project's requirements, supported behavior, test policy, architecture, recent changes, review feedback, and available test results. Identify important behavior such as critical workflows, regressions, validation, failure handling, state transitions, and boundaries. Use the project's own tools and language for inspection.

Establish a baseline before proposing improvement when useful evidence is available. A baseline can include existing tests and assertions, recent failures, coverage reports, duration history, observed setup or triage cost, and maintainer reports. Record the revision, environment, scope, and date when they affect interpretation.

## Look for candidate gaps

Consider these categories without treating every signal as a confirmed defect:

- **Missing protection:** important behavior, failure paths, or boundaries lack a test that asserts a meaningful outcome.
- **Brittle or weak tests:** tests depend on incidental implementation details, unstable selectors or fixtures, timing, shared mutable state, environment assumptions, or assertions too weak to detect a relevant regression.
- **Flaky tests:** a test has produced intermittent results, nondeterminism, order dependence, parallelism issues, or sensitivity to an external dependency. A plausible cause is not proof that flakiness occurred.
- **Slow feedback:** duration history or profiling shows a test, setup step, or suite slows useful feedback.
- **Other maintenance concerns:** ignored failures, obsolete tests, excessive duplication, or checks that no longer match supported behavior, when repository evidence supports the concern.

Use evidence that fits the claim. A source inspection can show that a case is not apparent, but may not prove that no indirect test covers it. A coverage report can reveal unexecuted lines, but cannot establish that assertions protect the contract. Failure history can reveal observed outcomes, but may omit tests or environments that were not recorded. Duration data can identify a cost, but does not by itself show why the cost exists.

## Record observation and uncertainty

For each candidate, preserve enough information to find the behavior and evidence again. Use a link, path, test identifier, report reference, or concise description supported by the project. Separate:

- Observed evidence, such as a missing assertion, recorded intermittent failure, ignored check, or measured runtime.
- An interpretation or hypothesis, such as why a test may be fragile or which change could help.
- Missing evidence that would make the assessment more reliable.

Treat missing measurements as unknown. Do not invent a baseline, claim that all relevant tests were inspected when they were not, or copy secrets and sensitive data into a debt record. Follow the project's approved evidence handling and retention rules.

Use the [record template](../examples/debt-record-template.md) if a consistent shape helps. Adapt or omit fields that do not fit the existing tracker.
