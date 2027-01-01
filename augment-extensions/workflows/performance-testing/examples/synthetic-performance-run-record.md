# Synthetic Performance Run Decision Record

> **Illustration only:** All system names, owner decisions, workloads, durations, thresholds, measurements, and outcomes in this example are invented. Numeric values are synthetic illustrations, not defaults or recommendations. They are not evidence about any real service. In an actual project, replace them with approved project criteria and observed results.

## Example context

- System: fictional `Northwind Cart` service.
- Owner and approver: fictional service owner and reliability lead.
- Environment: isolated synthetic-data test environment.
- Candidate: fictional revision `cafe123`.
- Baseline: fictional revision `beef456` in the same environment.
- Data: generated cart records only; no customer data or credentials in the report.
- Coordination: the fictional owner approved the run window, load bounds, observers, stop conditions, and recovery plan.
- Instrumentation: request latency percentiles, successful throughput, error rate, service saturation, queue depth, and health checks. The generator and server clocks are aligned for this illustration.

## Synthetic project decisions

For the illustrated normal-load scenario, the fictional owner approved a workload of 120 requests per second with a representative cart and checkout request mix. The fictional acceptance criteria are p95 latency at or below 300 ms, error rate at or below 0.5%, throughput at or above 110 requests per second, and no breach of the recorded saturation or queue guardrails. The fictional owner also chose a maximum 10% p95 change from a materially comparable baseline as a review trigger.

These criteria belong only to the fictional example. A consuming project must derive its criteria from its own approved SLOs, capacity objectives, risk limits, or explicit owner decisions.

## Run summary

| Scenario | Objective and evidence | Disposition |
|---|---|---|
| Normal load, candidate run A | At the synthetic approved workload, p95 was 278 ms, error rate was 0.2%, throughput was 118 requests per second, and guardrails held. The comparable baseline p95 was 270 ms, a synthetic change of about 3%. All stated normal-load criteria were met. | **PASS** for the stated normal-load criteria. |
| Normal load, candidate run B | Under the same synthetic conditions, p95 was 340 ms while other listed criteria held. The 300 ms fictional limit was exceeded. | **FAIL** for the stated normal-load criteria, regardless of the other measures. |
| Stress | Demand increased in fictional controlled steps beyond the 120 requests per second normal-load target. At the fictional boundary, the service returned its expected overload response and returned to its normal health state within the fictional 45-second recovery objective after load stopped. | **PASS for capacity discovery and recovery only.** This does not establish normal-load acceptance; use the separate load result for that decision. |
| Soak | A fictional 6-hour sustained run was planned. The memory metric stream stopped after hour 4, so resource growth could not be compared over the required period. | **INCONCLUSIVE.** Repair instrumentation and repeat the scenario before making a stability claim. |
| Proposed shared-environment run | The required fictional shared-service authorization was not issued, so no workload was generated. | **NOT RUN.** Missing authorization is not a pass or a failed measurement. |

## Comparison and limits

The load candidate and baseline use the same fictional workload, metric definitions, environment, configuration, and synthetic data. Run A supports a comparison under those stated conditions. The change value is descriptive; the absolute criteria and owner-selected comparison trigger both remain visible.

Run B breaches an absolute criterion, so the result is a fail even if another metric or repeat looks favorable. If repeated runs vary materially, the report should show the spread and investigate noise rather than selecting only a favorable run. If environment, workload, instrumentation, or data conditions drift, mark the comparison inconclusive until it can be repeated or otherwise justified.

The stress result answers a capacity and recovery question. It does not override a normal-load failure and does not prove acceptable behavior for every demand level. The soak result remains inconclusive because a required signal is missing.

## Follow-up

- Investigate the fictional run B latency breach using the recorded saturation, queue, and dependency evidence.
- Repair the fictional soak memory metric and repeat under the same approved duration and guardrails.
- Preserve the approval, run configuration, candidate and baseline identities, raw metric references, anomalies, and final disposition in the fictional project's approved record system.
- Reconfirm the fictional load bounds and approval before another run. Do not infer approval for a different environment or workload.
