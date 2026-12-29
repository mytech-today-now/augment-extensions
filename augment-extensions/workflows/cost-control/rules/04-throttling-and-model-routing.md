# Throttling and Model Routing

Choose a control that matches the workload and policy authority. Cost savings are not successful if they violate the service contract, reduce safety, or silently discard user work.

## Define safe throttle actions

Possible controls include limiting request admission, concurrency, or a workload-specific rate; queueing eligible work; deferring low-priority jobs; pausing an identified noncritical workload; or returning a clear capacity response. Select only controls supported by the consuming system. Define the bound, affected scope, maximum duration, queue or retry behavior, and user or operator communication.

Before choosing a throttle, document:

- which request classes are affected and which are protected;
- how queued, rejected, cancelled, and retried work is reported;
- the limit, duration, and restoration behavior approved for this workload;
- the owner notification and user-visible response.

Do not apply a broad account-wide restriction when the policy only covers one workload. Protect interactive and safety-critical work according to the service's own priority and availability policy. Ensure queue growth, retries, or delayed work will not create a larger cost spike when the limit is lifted.

## Gate model downgrades on suitability

Maintain an explicit set of approved routing candidates for each eligible task class. Evaluate candidates against representative tasks and the requirements that matter for that class, including correctness, quality, safety, refusal behavior, tool use, latency, availability, context limits, data handling, and applicable licensing or governance constraints. Re-evaluate after meaningful model, prompt, provider, or workload changes.

Only route to an alternative if its current authoritative rate information supports the expected cost decision and it passes the task's configured requirements. A lower nominal rate does not establish lower total cost if retries, longer outputs, extra verification, or latency effects increase consumption. A lower-cost candidate may be unacceptable or unavailable for a particular task. Preserve a supported escalation or human-review route when no candidate meets the requirements.

## Make transitions observable and reversible

Represent each operating mode with a named state and an accountable policy version. Record the previous and new state, scope, trigger evidence, action result, effective time, and planned review or expiry. Surface the change to the relevant operators and, when behavior is user-visible, to affected users in language that does not overstate certainty.

Define the response when applying a control partially fails. Do not report success until the control plane confirms the observed state. If confirmation is missing, record the result as uncertain, notify the owner, and prevent unbounded retries. Provide a direct disable path and a tested way to restore the prior mode.

## Preserve service and safety requirements

Before allowing an automatic route or throttle, bind it to the request class and its policy. Keep user-configured quality, latency, availability, privacy, residency, and safety constraints as hard eligibility conditions. Do not let the cost policy weaken those constraints implicitly. Route high-impact, sensitive, or unclassified tasks to the normal policy or a human decision path unless their eligibility has been explicitly reviewed.

Expose the reason a request was delayed, limited, or routed differently. Maintain enough safe telemetry to evaluate the impact without logging prompt or response contents. Track quality and service indicators alongside cost so a cost reduction cannot mask a degraded outcome.

```text
candidate is approved for this task class
AND current policy authorizes the transition
AND quality, safety, data handling, latency, and availability checks pass
```

If any condition is unknown or false, do not downgrade that request. Use the separately approved normal, hold, or review path.
