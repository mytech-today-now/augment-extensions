# Synthetic Test-Debt Backlog Example

Every behavior, observation, label, time period, and estimate below is invented for illustration. None is a recommended threshold or a claim about a real system.

| Synthetic item | Evidence and limits | Risk and priority rationale | Bounded next action |
|---|---|---|---|
| Missing protection: a validation boundary has no focused failure assertion | A fictional code review found one input rejection branch with no corresponding test in the inspected suite. The inspection did not establish whether another layer covers it. | A fictional owner ranks the behavior as high impact because invalid input could affect stored state. Confidence is medium until the broader suite is checked. | Confirm coverage at the relevant boundary, then add the smallest behavior-level failure test if the gap remains. |
| Brittle test: a result assertion depends on incidental internal structure | A synthetic test changes whenever an unrelated internal element is rearranged. Recent review history records repeated updates, but no behavior regression. | A local maintainer schedules it with other maintenance because current user-visible behavior remains protected. Effort is estimated as small, not measured. | Identify the behavior contract and replace the unstable assertion with a focused assertion against that contract. |
| Flaky test: a fixture produces intermittent outcomes | Synthetic run history contains different results under similar recorded conditions. The available record omits one environment detail, so the cause remains unconfirmed. | The owner raises investigation priority because the intermittent failure interrupts a critical workflow. The evidence does not show the product is correct or the test harmless. | Preserve the failures, compare controlled conditions, and follow the project's flaky-test process before changing assertions or quarantine state. |
| Slow feedback: suite setup appears to dominate elapsed time | Fictional duration history suggests repeated setup is expensive. A profile has not yet confirmed the source, and measurements came from two different environments. | The team schedules profiling before optimization because impact on feedback is plausible but the size is uncertain. | Profile a comparable run, then evaluate a safe setup or selection change while retaining meaningful coverage. |

## Review after remediation

For each item, record the actual change, checks and conditions, before-and-after evidence when comparable, and any remaining uncertainty. Do not convert these illustrative items into real findings without checking the consuming project's behavior and evidence.
