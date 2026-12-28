# Budget Planning and Estimation

Set the resource boundary before spending effort, then make estimates traceable to their evidence. A token count, context window, monetary amount, elapsed time, and tool-call count answer different questions.

## 1. Identify the limits

For each limit, record its unit, scope, source, and whether it is hard, estimated, or unknown.

| Limit | What it constrains | What to record |
|---|---|---|
| Context-window capacity | Information available in one model interaction or session | Model or tool identity when known, documented capacity, current context estimate or meter, and the output reserve |
| Input-token limit | Input accepted by one request | Per-call maximum and whether system instructions, history, retrieved text, and tool results count |
| Output-token limit | Output accepted from one request | Per-call maximum and expected response size |
| Per-call or per-task token budget | Aggregate usage assigned to a request or task | Budget scope, included calls and retries, and accounting source |
| Monetary cost | Charges under a provider's current billing model | Currency, price source and date, input/output or other billable categories, and whether failed requests are included |
| Elapsed time | Wall-clock duration | Start point, end point, and whether waiting or tool runtime is included |
| Tool-call limit | Number of operations against tools or services | Which tools count, whether retries count, and the stopping rule |

Do not infer a task budget from a context-window size. A context window is capacity for a particular interaction, not a promise that all available capacity should be consumed. A per-call limit does not establish an aggregate task limit. A token estimate does not establish monetary cost without the applicable current meter and rate rules.

## 2. Establish authority and scope

1. Extract limits and acceptance criteria stated by the user, owner, project policy, or current provider configuration.
2. For each limit, write its scope. Examples include one request, one task, one session, a time interval, or a monetary ceiling.
3. Preserve the stated hard limit exactly. Do not enlarge or reset it. Ask the authorized owner if a larger cap is required.
4. If no hard cap is defined, distinguish a working estimate or timebox from an authorized hard limit. Do not invent a policy or claim that a soft estimate is enforced.
5. Record independent limits independently. For example, a token cap does not replace a wall-clock or tool-call cap.

## 3. Allocate the work

Break the task into the phases needed for its acceptance criteria:

1. Planning and constraint review.
2. Repository or source inspection.
3. Implementation.
4. Review for correctness, security, data integrity, and compatibility.
5. Required verification.
6. Reporting and handoff.

Estimate each phase from the actual task, files likely to be read, known usage from comparable work, and tools available. Reserve capacity for implementation and the verification that protects the required behavior. Do not assign all remaining capacity to optional polish. Identify work that can be deferred without dropping an acceptance criterion.

## 4. Estimate with uncertainty

Use the strongest available evidence and label its limits:

- Prefer an authoritative provider meter or a tokenizer that is available for the relevant model and content.
- If using a tokenizer, confirm it applies to the model and account for special formatting or multimodal content it does not measure.
- Otherwise estimate from known request sizes, retrieved files, prior comparable tasks, or a stated rough range. Explain what is missing.
- Include system and developer instructions, conversation history, retrieved source text, tool output, retries, and the final response when the chosen budget scope includes them.
- Record both an expected estimate and a plausible high case. Add an explicit safety margin appropriate to uncertainty and task risk.
- Do not report a made-up exact count, fixed provider price, universal percentage, or guaranteed saving.

At a warning point, compare remaining budget with the high-case cost of required work plus the safety margin. Use a threshold supplied by policy or the task. If none exists, state the warning rule you are using as an operational estimate and keep it separate from the hard cap.

## Pre-work checklist

- [ ] Objective and acceptance criteria are explicit.
- [ ] Each resource limit has a unit, scope, source, and status.
- [ ] Hard limits and soft estimates are distinguishable.
- [ ] Estimates include assumptions, uncertainty, and a safety margin.
- [ ] Required review and verification have reserved capacity.
- [ ] Warning, compaction, and stop conditions are recorded.
- [ ] Any unknown provider limit or price is labeled unknown pending verification.
