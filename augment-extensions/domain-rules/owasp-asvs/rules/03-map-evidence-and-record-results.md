# 03. Map evidence and record results

## Purpose

Make each review result traceable to evidence and method. Missing evidence, a passing unit test, or the presence of security-related code is not by itself proof that an ASVS expectation is satisfied.

## Record an evidence trail

For every in-scope expectation or grouped review item, capture:

- A version-qualified ASVS reference or the exact chapter and section in the selected release.
- Applicability and the reason for any exclusion.
- Evidence examined, such as source paths and revision, configuration, design records, test output, or dated runtime observations.
- What the evidence demonstrates and what it does not demonstrate.
- The review method and whether a test or observation was actually performed.
- A disposition, reviewer, date, and follow-up owner when evidence is missing or disputed.

Prefer the smallest evidence excerpt that supports a conclusion. Cite a real path or artifact only after confirming that it exists in the reviewed revision. Do not include secrets or personal data in findings.

## Use consistent dispositions

| Disposition | Meaning | Minimum record |
|---|---|---|
| **Verified** | Examined evidence is sufficient for the selected expectation and declared review method. | Evidence location, observation, method, and limits. This is a review result, not an overall compliance claim. |
| **Finding** | Evidence confirms a defect or unmet expectation within the review scope. | Verified affected surface, observed behavior, impact, verification detail when available, and a practical recommendation. |
| **Needs evidence** | Applicability or outcome cannot be decided because evidence is missing, incomplete, unavailable, or conflicting. | Missing or conflicting source, why it matters, and the evidence or owner decision needed next. |
| **Not applicable** | Available scope evidence shows the expectation does not apply to this boundary. | The feature or condition considered, supporting evidence, and a concise rationale. |
| **Not reviewed** | The expectation was not examined, including when it was excluded from the review or deferred. | Reason not reviewed and whether it is out of scope, deferred, or constrained by time or access. |

Do not use **Verified** as a default. Do not turn **Needs evidence** into **Not applicable** merely because a feature was not found in a partial repository scan. An unresolved conflict remains **Needs evidence** until an owner or better evidence resolves it.

## Separate evidence methods

State the work performed and not performed. Keep these distinct:

- **Implementation review:** reading source, configuration, infrastructure, design, and tests. It does not prove runtime behavior by itself.
- **Test execution:** running named tests in a stated environment and recording the result. A test not run is not passing evidence.
- **Dynamic testing:** observing a running system with the target, environment, and actions stated. Do not imply this from source inspection.
- **Penetration testing:** a scoped security assessment with its own authorization, methods, environment, and report. Code review is not a penetration test.
- **Production verification:** observing the actual production configuration or behavior. A local fixture or development environment is not production evidence.
- **Formal assessment:** an assessment against a defined scheme and assessor process. This module and its checklists do not provide certification.

Do not run tools against external systems unless the project has separately authorized the target and method. A static review can still identify questions that require an owner or a separately approved test.

## Deliverable

Use the [synthetic evidence matrix](../examples/evidence-matrix.md) as a format example. For each real disposition, include a short evidence-based explanation and preserve unresolved work as follow-up.
