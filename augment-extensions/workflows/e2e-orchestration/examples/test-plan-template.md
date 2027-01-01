# End-to-End Journey Plan Template

Use this template to decide whether a complete browser or API journey adds evidence that lower-level checks do not already provide. The record describes intended coverage until a run and its outcome are documented.

## Scope

- **Journey and requirement:**
- **User or system impact if it fails:**
- **Reason for end-to-end coverage:**
- **Test boundary:** browser, API, or combined
- **Lower-level coverage already available:**
- **Important uncovered risk or assumption:**

## Scenario

| Field | Project-specific value |
|---|---|
| Preconditions and configuration | |
| Synthetic data and isolation key | |
| Environment and dependency versions | |
| Real dependencies and substitutes | |
| Expected user-visible or API outcome | |
| Important error or recovery state | |
| Setup, cleanup, and interruption recovery | |
| Owner and accountable reviewer | |
| CI trigger or manual activity | |
| Runtime target and gate decision | |

## Failure evidence and privacy

- Evidence to retain: logs, trace, screenshot, request summary, timing, or other project-approved artifacts.
- Sensitive fields to redact or omit:
- Access and retention rule:
- What unavailable evidence or substituted dependencies limit the conclusion:
- Result vocabulary and owner for triage:

## Example decision record

The following is a fictional example only. It is not a test result or project requirement.

| Journey | Risk and level | Setup and data | Expected outcome | Owner and evidence |
|---|---|---|---|---|
| A fictional signed-in shopper places a small order | A change crosses the web client, order API, and disposable store. One browser path checks the assembled contract; line-item calculations remain covered by unit tests. | Fresh browser context, generated account, unique order key, isolated test environment, and a sandbox payment adapter. | Confirmation names the generated order. A supported read operation shows one stored order. Repeated submission follows the documented idempotency outcome. | Fictional suite owner reviews the test. Record the build, sanitized trace on failure, request status, order key, cleanup result, and the boundaries not exercised. |

Before adapting the record, confirm the project's requirements, owners, authorized environment, cleanup procedure, actual lower-level coverage, and CI gate policy.
