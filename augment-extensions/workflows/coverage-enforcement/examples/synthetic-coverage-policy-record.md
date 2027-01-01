# Synthetic Coverage Policy Record

**All names, configurations, and numbers in this example are fictional and illustrative. They are not defaults, recommendations, or repository policy.** The example describes a project decision only. It does not run a tool or establish release safety.

## Policy decision

- Project: Fictional Checkout Service
- Decision: Check behavior changes in the fictional order-total component and monitor the wider source inventory.
- Owner: Example quality owner, a fictional role.
- Policy: Separate line and branch targets for changed application code, plus a mutation target for a selected critical component.
- Rationale: The targets were chosen by the fictional team after measuring its own baseline, reviewing transaction risk, and checking the stability and cost of its tools. The values are not transferable to another project.

## Measurement context

- Revision: `fictional-revision-42`
- Tool: Fictional Coverage Tool version `1.0-example`.
- Configuration: `fictional-coverage-policy.example`, a name used only in this example.
- Test scope: The fictional service unit suite and its order-total component integration tests.
- Source scope: Changed application files, with the critical order-total component measured separately.
- Baseline: `fictional-revision-41`; source and test inventories were unchanged for this comparison.
- Instrumentation and build: The fictional team confirmed the source maps matched the tested revision and excluded build output from the authored-source denominator.
- Exclusions: No application source was excluded. One generated source map was outside the measured source inventory; it is not source behavior and is listed for clarity.

## Results and fictional policy

| Measure | Illustrative result | Fictional target | Fictional outcome |
|---|---|---|---|
| Changed-source line coverage | 85 of 100 measured lines, or 85% | At least 80% for this example's changed-source scope | PASS for this measurement only |
| Changed-source branch coverage | 72 of 100 measured branch outcomes, or 72% | At least 70% for this example's changed-source scope | PASS for this measurement only |
| Mutation score for the selected critical component | The fictional tool reported 64 killed and 16 survived valid mutants. It reported 5 equivalent and 2 invalid mutants separately and excluded those 7 from its score denominator. The fictional score is 64 / (64 + 16), or 80%. | At least 75% for this example's selected mutant scope, under the fictional tool's stated formula | PASS for this mutation sample only |

The fictional report includes the raw counts and denominator. The excluded mutants remain visible and are not treated as kills. The team reviewed surviving mutants separately. The score does not describe other components or unselected mutations.

## Gate behavior and limits

- The fictional CI gate requires successful tests and a fresh report tied to the tested revision.
- A missing report, invalid configuration, source inventory mismatch, or measurement failure produces a non-pass outcome. Stale output is not reused.
- A below-target result reports the metric, measured value, denominator, source scope, target, and a next investigation step.
- Passing these example targets does not prove requirements are complete, assertions are meaningful, or the release is safe. The fictional project's other review and release criteria still apply.
- No exception was requested. Any future exception would record its reason, affected scope, owner or reviewer, evidence, residual risk, and reconsideration event under the fictional project's own process.
