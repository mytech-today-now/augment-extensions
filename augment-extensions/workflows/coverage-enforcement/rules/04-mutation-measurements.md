# 04. Interpret Mutation Measurements

Mutation testing can help assess whether selected tests notice representative changes to selected code. It complements line and branch measurement; it does not replace them or prove broad correctness.

## Verify the score definition

Mutation tools can generate different operators, select different source and tests, and classify outcomes differently. Before defining a mutation gate, identify:

- Tool and version, mutation operators, source and test scope, and run configuration.
- The tool's exact numerator, denominator, and score formula.
- Raw counts for killed, survived, uncovered or not reached, timed out, invalid or uncompilable, equivalent, and inconclusive mutants, where the tool reports those categories.
- Which outcomes the tool excludes from a score and the reason for any project-specific exclusion.

Do not assume that timeout means killed, that an uncovered mutant is the same as a survivor, or that every difficult survivor is equivalent. Preserve the tool's categories and use its documentation for their meanings. An apparently equivalent mutant needs a reasoned review; equivalence can be difficult to establish.

## Select a useful mutation policy

Choose mutation scope and frequency from risk, feedback time, environment stability, and review capacity. A project may run a focused set on high-risk code for routine changes and a broader run less frequently if its own policy supports that pattern. Record the trade-off and do not present a limited sample as a whole-project result.

If mutation testing is too slow or unstable to gate every change, keep its result as separate evidence and state when it was last run and what it covered. A missing, partial, or failed run is not a score. Ensure the unmodified tests pass before interpreting mutant outcomes; otherwise report the assessment as limited or inconclusive under the tool and project rules.

## Review survivors and exclusions

A surviving mutant may reveal an assertion gap, but it may also represent irrelevant behavior, a tool limitation, an invalid mutation, or code outside the decision's scope. Review it against intended behavior and the selected scope. Keep unresolved classifications visible. For detailed planning, execution, classification, and follow-up, consult `workflows/mutation-testing`.

Never hide survivors or exclusions to increase a displayed score. A mutation threshold is project policy applied to defined evidence, not a universal definition of test quality.
