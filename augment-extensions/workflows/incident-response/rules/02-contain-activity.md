# Contain Ongoing Activity

When further activity could increase impact, prioritize appropriate containment using the consuming system’s available safeguards. Only an authorized operator should apply a control.

## Decide whether activity needs to be limited

Confirm what may still be running, queued, scheduled, retried, or capable of taking an external action. If the state is unknown and the potential impact is material, contact the system owner or designated operator promptly. Do not assume that a completed response means the workflow has stopped.

Select the narrowest effective control the system actually supports, such as pausing a run, stopping a queue or scheduled job, disabling a specific tool capability, or isolating an affected execution environment. Use the control only within the operator’s authority and local incident procedure. This guidance does not stop a process or change access.

If the operator lacks authority, ask the authorized owner to act through the established route. Do not bypass safeguards, grant extra permissions to let the agent recover itself, or continue a potentially harmful run merely to collect more evidence. Do not blindly retry a failing or harmful run.

## Consider containment effects

Before taking an action when time permits, consider whether it could:

- Destroy, rotate, overwrite, or make evidence unavailable.
- Interrupt unrelated users, workloads, safety controls, or scheduled work.
- Trigger retries, fallback actions, duplicate work, or additional cost.
- Leave a queue, downstream copy, or external capability active.
- Make later recovery harder or create an inconsistent system state.

Do not delay a necessary containment action to preserve evidence if the delay would increase likely harm. Record the state before action when safe and available, then record what the action changed and what remains active.

## Record the action

For each important containment step, record who acted, when and in what timezone, which system and scope were affected, the reason, the outcome, and any collateral effect or follow-up needed. Distinguish an attempted control from a confirmed result.

```text
time and actor: who took or requested the action
control and scope: existing control used, and the bounded target
reason: risk the action was intended to reduce
result: confirmed stopped or limited, failed, partial, or unknown
side effects: evidence, service, user, queue, or recovery impact
next check: responsible owner and what must be verified
```

The record format is illustrative. Use the consuming organization’s approved incident system where one exists.
