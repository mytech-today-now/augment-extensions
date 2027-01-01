# 01. Define the Question and Scope

## State the decision

Write down what decision the assessment will inform. Name the behavior and code whose test effectiveness is uncertain, the relevant requirement or expected behavior, and why a missed regression matters. A question such as "Do these tests detect changes to the fee boundary rule?" gives a reviewable target. A request to "get a better score" does not.

## Select a risk-based target

Choose code and tests that are relevant to the question. Consider impact, likelihood, change frequency, complexity, and uncertainty. A focused run on a high-value behavior can reveal more actionable evidence, finish sooner, and make survivors easier to review than an indiscriminate whole-repository run.

Decide whether the run should be targeted, incremental, or broader. Record its boundary and why it fits the decision. A broad run can expose more selected behavior, but it can cost more time and produce more low-value or difficult-to-classify mutants.

## Record scope and exclusions

Record included code, related tests, behavior, and any selected mutation families or operators. Identify generated, vendored, unsupported, or otherwise excluded code. Exclude code only for a documented reason such as tool incompatibility, lack of ownership, or irrelevance to the decision. Keep exclusions visible; do not use them to improve a reported score.

If the selected scope cannot answer the question, narrow or revise the question before running. Do not present a score for one scope as evidence about the entire project.
