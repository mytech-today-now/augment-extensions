# Stale Data, Hysteresis, and Recovery

Usage and billing sources can be delayed, incomplete, or revised. Cost automation must know when its signal is still trustworthy and must avoid repeatedly switching modes around a noisy boundary.

## Choose behavior for unreliable data

For each signal, define an acceptable age, required coverage, reconciliation state, and minimum attribution quality. The limit should reflect the source's documented delay and the workload's risk. Alert when a source exceeds it. Mark a value unknown when it is missing, malformed, contradictory, or outside the policy's accepted conditions.

The policy owner must choose the behavior for each data-failure case. Options can include continuing the current approved mode, holding automation changes, switching to an explicitly reviewed conservative mode, or requesting human review. The correct choice depends on safety, service availability, cost exposure, and the effects of delayed work. Document the choice and what operators should do if the condition persists. Do not turn missing values into zeros or silently reuse stale values as current.

Use an explicit transition record such as:

```text
signal state: fresh | stale | missing | contradictory | insufficient coverage
policy state: observe | alert | bounded action | hold for review | recover
reason: source status and policy condition that selected the state
```

Separate two questions: whether an alert should be raised and whether an automatic action is authorized. A stale signal may still merit an alert while being unsuitable to trigger a route change. Make that distinction visible in logs and dashboards.

## Prevent mode oscillation

Use hysteresis or an equivalent stability control. For example, configure a distinct recovery condition from the entry condition, require persistence across operator-selected observations, and apply a reviewed cooldown or minimum hold time. Choose these values from source latency, expected workload variation, service limits, and the cost of delayed recovery. Do not prescribe one numeric interval for all systems.

Do not let a late event or invoice correction replay a stale action without checking current policy state and evidence. Deduplicate events and ensure only one transition for the same policy, scope, and observation state can be active. Keep operators able to see the current state and why it has not recovered.

## Define recovery before activation

Specify how the system returns to its normal state after the signal clears or reliable data resumes. Consider queue drainage, controlled rate restoration, candidate-model health, quality or safety checks, and user-visible effects. Restore only after the policy's recovery condition is satisfied. Make rollback independent of a successful automatic recovery path so an authorized operator can intervene directly.

If the trigger returns during cooldown or recovery, use the policy's documented transition rules. Avoid stacking throttles or downgrades without a clear precedence model. If state is uncertain, stop additional changes and escalate unless the policy explicitly authorizes another bounded action.

At minimum, the owner should define:

- entry and separate recovery conditions;
- the required persistence or hold behavior;
- precedence when another policy controls the same workload;
- who can override or restore a state and where it is recorded.

## Test failure and recovery paths

Exercise delayed, missing, duplicate, out-of-order, malformed, and revised records. Confirm that the configured data-failure choice is followed, alerts describe the uncertainty, actions remain bounded, and recovery does not oscillate. Test control-plane timeouts and partial application, operator disablement, rollback, and restart with an active control state. Preserve enough evidence for later reconciliation without retaining unnecessary content.
