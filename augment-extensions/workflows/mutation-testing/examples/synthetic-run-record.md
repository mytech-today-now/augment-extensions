# Synthetic Mutation Run Record

> **Synthetic illustration only.** The scope, test result, tool behavior, counts, classifications, and follow-up below are invented. No mutation tool or test suite was run. These values are not a target score or threshold.

## Question and baseline

- **Question:** Would the selected tests detect representative changes to a fictional fee-boundary rule?
- **Decision:** Decide whether a focused test-oracle review is warranted for this behavior.
- **Scope:** One fictional fee-boundary behavior and its selected tests. This is not a repository-wide assessment.
- **Baseline:** In this synthetic scenario, the unmodified selected tests are recorded as passing on source revision `example-r7`. The revision and result are invented.
- **Environment and data:** Fictional repeatable local environment with synthetic input values and no external side effects.

## Tool and run assumptions

- **Tool and version:** Synthetic placeholder, not a real product or package.
- **Operators:** Illustrative set of generated behavior changes. No operator compatibility or tool capability is asserted.
- **Test invocation:** `fee-boundary-test-selection` is an illustrative label, not a real command.
- **Configuration:** Invented example settings. A real report must record the selected tool's actual configuration, scope, timeouts, and concurrency.
- **Outcome semantics:** For this example only, assume the selected synthetic tool documents the raw categories below and calculates its score as killed divided by killed plus survived. It excludes the other listed categories from this denominator. Another tool may define the score differently.

## Raw outcomes

| Tool-reported category | Synthetic count | Treatment in this example |
|---|---:|---|
| Killed | 8 | Included in the assumed numerator and denominator |
| Survived | 4 | Included in the assumed denominator |
| Uncovered or not reached | 2 | Reported separately and excluded by this example's assumption |
| Timed out | 1 | Reported as timeout, not as killed; excluded by this example's assumption |
| Invalid or uncompilable | 1 | Reported separately and excluded by this example's assumption |
| Equivalent | 1 | Reported separately and excluded by this example's assumption |
| Flaky or inconclusive | 1 | Reported separately and excluded by this example's assumption |
| **Total generated candidates** | **18** | All categories remain visible |

## Score and interpretation

Under the invented formula above, the synthetic score is `8 / (8 + 4) = 8 / 12 = 66.7%`. The denominator is 12 because this example assumes the synthetic tool includes only killed and survived mutants. The six candidates in the other categories are still reported and are not silently treated as kills or removed from the record.

This score describes only the fictional selected mutants and test scope under the stated assumption. It does not establish that the tests are correct, that every survivor is a defect, or that the result transfers to other code. No passing threshold is applied. Mutation outcomes do not replace code coverage or requirement review.

## Follow-up decision

The fictional reviewer inspects all four survivors against the intended fee behavior. The reviewer records one as a meaningful test-oracle gap and chooses to add a focused behavior assertion. The other three remain recorded as survivors until each has an evidence-based classification. The timeout, uncovered candidates, invalid candidate, and flaky candidate also remain in their raw categories.

The next action is to confirm the unmodified baseline still passes and run a separate, comparable mutation assessment to check whether the intended mutant is detected. This example reports no retest result and does not claim the gap has been closed. Production behavior is not changed merely to raise the score.
