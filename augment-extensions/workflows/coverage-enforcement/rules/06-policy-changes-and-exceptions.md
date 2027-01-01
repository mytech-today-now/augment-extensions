# 06. Review Policy Changes and Exceptions

Keep a coverage policy small enough to understand and detailed enough to reproduce. Store it with the consuming project's normal test or CI configuration and review changes using the project's existing ownership process.

## Record a decision

For a policy or coverage report, record the fields that apply:

- Decision, behavior, project revision, and responsible owner or reviewer.
- Tool and version, configuration, test selection, source scope, environment, and report reference.
- Line and branch results, each denominator, configured thresholds, and exclusions.
- Mutation tool and scope, raw outcome categories, formula, denominator, exclusions, and result if used.
- Baseline or comparison point, material changes in scope or conditions, and measurement limitations.
- Gate outcome, reason, next action, and any separate release or risk decision.

Use the [policy record template](../examples/coverage-policy-record-template.md) or the consuming project's established record format. Keep summary values traceable to the generated evidence.

## Review threshold changes

When changing a threshold or measured inventory, include the previous and new rule, affected metric and scope, measured baseline, reason, expected effect, and evidence that the change does not hide a material gap. Update the project configuration and policy documentation together. Review the change under the same project ownership rules as other quality policy.

Do not lower a threshold or alter the denominator solely to turn a failing gate green. If a lower target is justified by corrected measurement or changed scope, preserve the earlier result and explain why the new result is the relevant comparison.

## Keep exceptions narrow and revisitable

An exception record identifies its reason, affected metric and source scope, owner or reviewer, evidence, residual risk, and the event or process that will reconsider it. Use the consuming project's existing approval path. Do not invent a separate approver or fixed expiration period.

An exception does not transform missing or invalid measurement into a pass. Report the gate outcome and the authorized exception separately, retain the exception with the evidence, and revisit it when the stated reconsideration condition occurs.
