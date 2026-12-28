# Example: Bounded Development Task Plan

> **Illustrative fixture only.** The repository, acceptance criteria, limits, estimates, and safety reserve below are invented for this example. They are not provider measurements, prices, or universal recommendations.

## Objective and acceptance criteria

**Objective:** Add a small optional status label to a fictional issue list.

**Acceptance criteria:**

1. Existing issue data remains readable when the label is missing.
2. The label is escaped in the rendered view.
3. The focused behavior check passes.
4. The report names the files changed and checks actually run.

## Limits and estimates

| Resource | Example boundary | Status and scope |
|---|---:|---|
| Task token cap | 25,000 input plus output tokens in aggregate | Fictional hard cap supplied by the fictional owner for this task |
| Per-call input/output limits | Not recorded | Unknown until the selected model and current configuration are checked |
| Cost | Unknown | No current authoritative rate or billable usage meter is available in this fixture |
| Tool calls | 30 | Fictional task limit; includes shell and repository tools, retries count |
| Elapsed time | 45 minutes | Fictional wall-clock cap, including tool wait time |

| Phase | Expected token estimate | Plausible high case |
|---|---:|---:|
| Planning | 1,000 | 1,500 |
| Repository inspection | 3,000 | 4,000 |
| Implementation | 5,000 | 7,000 |
| Review | 3,000 | 4,000 |
| Verification | 3,000 | 4,000 |
| Reporting | 700 | 1,000 |
| **Total before reserve** | **15,700** | **21,500** |
| Explicit uncertainty reserve | Not a usage estimate | 3,500 |

The expected and high-case figures are rough planning estimates. No tokenizer or provider meter is available in this example, so actual usage is **unknown**. The 25,000-token cap includes task input and output as stipulated in the fictional request. Tool calls and elapsed time have separate caps.

## Work plan

1. Inspect the existing renderer and tests before editing. Stop if compatibility requires a broader change than the criteria allow.
2. Implement the optional label with an absent-value default and the project's existing escaping method.
3. Review the changed path for escaping, data compatibility, and regressions.
4. Run the focused behavior check. Keep a broader check only if required by repository policy and within the accepted limits.
5. Report results and remaining unknowns. Do not convert the estimate into a measured count.

## Warning and stop conditions

- Warning: when the remaining token estimate is less than the plausible high case for review, verification, reporting, and the stated reserve, pause optional work and update the ledger.
- Compaction: compact before the next required phase if the current context is likely to lose acceptance criteria or evidence references.
- Stop: do not exceed the fictional 25,000-token cap, 30 tool calls, or 45 minutes. If a required check cannot fit, stop with a partial report and request an authorized change.
