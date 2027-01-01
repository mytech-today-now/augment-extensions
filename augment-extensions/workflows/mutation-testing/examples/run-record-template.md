# Mutation Run Record Template

Complete this record under the consuming project's requirements, test policy, security rules, data-handling constraints, and approval process. Use the selected tool's documentation for the exact version. Do not fill unknown evidence with assumptions.

## Question and scope

- Decision this run informs:
- Behavior or requirement under assessment:
- Source revision:
- Included code and selected tests:
- Risk rationale and run type (targeted, incremental, or broader):
- Excluded code or mutation families and reasons:

## Baseline and environment

- Baseline test result against unmodified source:
- Known failures, skips, and unavailable checks:
- Runtime, relevant dependencies, and configuration:
- Environment and data category:
- Nondeterministic inputs and controls:

## Tool and safe execution

- Tool and version:
- Tool documentation consulted:
- Configuration and mutation operators:
- Exact project-approved test invocation:
- Isolation and side-effect controls:
- Timeout, concurrency, retry, and resource budget:
- Start/end time and interruption, if any:

## Raw outcomes and score

| Tool-defined category | Count | Included in score denominator? | Notes |
|---|---:|---|---|
| Killed |  |  |  |
| Survived |  |  |  |
| Uncovered or not reached |  |  |  |
| Timed out |  |  |  |
| Invalid or uncompilable |  |  |  |
| Equivalent |  |  |  |
| Flaky or inconclusive |  |  |  |
| Other tool-defined category |  |  |  |

- Tool-reported score and selected score name:
- Documented numerator and denominator:
- Formula and calculation, if available:
- Exclusions and special-category effects:
- Report or log location:

## Review and follow-up

- Meaningful survivors and behavior or requirement reviewed:
- Equivalent, irrelevant, unreachable, invalid, or unresolved classifications with rationale:
- Focused test or other follow-up decision:
- Baseline result after follow-up changes:
- Separate retest scope and raw outcome:
- Material limitations and comparability notes:
- Human reviewer or decision owner under project policy:
