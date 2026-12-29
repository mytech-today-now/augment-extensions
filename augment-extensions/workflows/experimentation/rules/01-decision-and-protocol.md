# 01. Decision, Hypothesis, and Protocol

## Name the decision

Write the concrete decision the experiment should inform. Examples include choosing a prompt for a bounded task set, deciding whether an agent strategy merits more offline evaluation, or checking whether a rule set prevents a known failure. State who owns the decision and what actions are possible: keep the baseline, revise a candidate, gather more evidence, or advance under a separate approval process.

## State a falsifiable hypothesis

Before running the comparison, record:

- The intended population or task set and why it represents the decision.
- The baseline and each candidate variant, identified by stable version or digest.
- The expected benefit and the outcome that would count against the hypothesis.
- Relevant guardrails, expected tradeoffs, and a decision rule for positive, negative, and inconclusive results.
- Whether the evaluation is exploratory or intended to support a rollout decision.

Use a statement that could be contradicted by observed evidence. For example: "On the frozen synthetic support set, variant B will improve correct and source-supported answers over baseline A without increasing the predefined safety failures." Define the set, score, and failure before reading results.

## Write the protocol before observing results

Keep a dated protocol with the question, task eligibility, variants, evaluation mode, assignment method, run conditions, primary outcome, guardrails, exclusions, planned analysis, and decision criteria. Record changes as amendments with reasons and timestamps. Do not silently replace the protocol after seeing outcomes.

An early exploratory run can help expose missing cases or improve a rubric. Label it exploratory, preserve its record, and use a separate evaluation set or a clearly disclosed plan before making a rollout claim. A small qualitative review may be useful for discovering failure modes, but its observations do not establish population-level rates.
