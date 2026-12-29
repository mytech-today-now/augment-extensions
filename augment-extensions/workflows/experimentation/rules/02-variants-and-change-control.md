# 02. Variants and Change Control

## Keep the comparison interpretable

Change one material factor at a time when practical. For a prompt comparison, hold task inputs and other configuration constant. For an agent-strategy comparison, keep the tools and budgets consistent unless they are the factor under study. For a rule-set comparison, identify the exact changed rules and keep unrelated guidance fixed.

Combined or factorial designs can be useful when interactions are part of the question or several factors must be examined together. Name each factor and combination in advance, and use an analysis plan that can distinguish their effects. If the design cannot identify which change mattered, report that limit.

## Freeze and identify each variant

For every run, preserve the exact prompt, strategy, rules, model or provider identifier when applicable, system configuration, tool and retrieval settings, task inputs, evaluation rubric, and relevant software version. Record stable references such as a commit, content digest, or immutable artifact ID. Avoid storing sensitive contents when a safe reference and minimal summary are sufficient.

Prevent edits from changing a variant mid-run. Use a reviewed snapshot or immutable copy, restrict who can modify it during collection, and record any unavoidable change. If a material input changes, decide whether the affected runs are invalid, belong to a separate cohort, or require a new experiment. Do not combine them without explanation.

## Preserve provenance

Keep a run record that ties each result to its variant identifier, task identifier, conditions, timestamp or run window, evaluator, retry history, and validity status. Record exclusions with a reason established independently of whether the outcome favors a candidate. Protect experiment records under the consuming project's access and retention rules.

Before collecting outcomes, verify that:

1. Every variant has a stable ID and preserved content or digest.
2. The task inputs, rubric, model, and configuration are frozen or their planned differences are explicit.
3. The protocol says how changes, retries, exclusions, and missing results will be handled.
