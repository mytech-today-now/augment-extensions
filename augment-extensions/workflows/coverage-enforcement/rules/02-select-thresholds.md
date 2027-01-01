# 02. Select Thresholds from Project Evidence

Choose a threshold to support a stated quality decision. There is no universal coverage percentage. Do not copy a target because another repository, tool, framework, or module uses it.

## Establish a usable baseline

Measure a known revision with the intended source scope, tests, configuration, and environment before setting or changing a gate. Confirm the test run completed and the report belongs to that revision. Record current results, denominators, exclusions, unstable tests, and important evidence gaps.

If results cannot be reproduced or the included files are uncertain, resolve those measurement issues before using the score as a policy baseline. When an existing project has no dependable baseline, describe what the first measurement can and cannot establish.

## Choose targets from risk and maturity

Set line, branch, and mutation targets separately. Consider the code risk and:

- The likelihood and impact of a missed defect in the affected behavior.
- Whether the code implements a critical flow, safety boundary, authorization decision, data conversion, or failure recovery path.
- The measured baseline and how stable the tests and instrumentation are.
- The maturity of test oracles and the team's ability to investigate the remaining gaps.
- The time and compute cost of broader instrumentation or mutation runs.
- Other evidence needed for the decision, such as requirement review, integration behavior, or manual assessment.

Thresholds should reflect the decision they support. A number does not become useful merely because it is easy to configure. Do not average different metrics into one score that can hide a weak branch or critical component result.

## Select an enforceable scope

Choose the scope that answers the project's question and is supported by reliable tooling:

- **Whole project:** useful for monitoring broad health when the inventory and baseline are understood. A legacy shortfall may otherwise block unrelated changes.
- **Changed code:** can focus new or modified behavior if the tool maps changes to measured source consistently. Confirm how renames, deleted lines, generated output, and shared files are handled.
- **Critical component:** can give higher scrutiny to selected high-risk paths. Keep the component definition reviewable and avoid silently expanding or shrinking it.
- **Combined policy:** a project may use more than one scope, such as maintaining a whole-project floor while applying a separate changed-code or critical-component gate.

Report each scope and threshold independently. Do not claim changed-code coverage if the tool actually reports the whole repository, or the reverse.

## Improve an inherited baseline deliberately

If existing measurements are below a desired target, record the baseline and plan a staged path that adds meaningful checks while preserving current behavior. Possible project choices include monitoring first, requiring new or changed code to meet a separate target, prioritizing high-risk gaps, or deliberately adopting a whole-project gate after reviewing its impact.

Do not suddenly block unrelated work through an undocumented inherited-baseline rule. Do not lower a target just to clear a red gate. If a project intentionally changes a threshold or adopts a broader gate, review the rationale, scope, effect on developers, and supporting test work together.

Record every accepted target in the consuming project's policy and tool configuration. Revisit it when the baseline, risk, source inventory, test maturity, or tool semantics materially change.
