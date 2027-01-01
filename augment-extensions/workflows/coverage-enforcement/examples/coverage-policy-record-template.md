# Coverage Policy and Measurement Record Template

This is an illustrative, tool-neutral template. Replace placeholders with values verified in the consuming project. It does not define executable configuration or recommended thresholds.

## Policy decision

- Project and component: `<project and measured component>`
- Decision this policy supports: `<behavior or risk decision>`
- Owner or reviewer: `<project-designated owner>`
- Policy location and revision: `<configuration and policy reference>`
- Selected scope: `<whole project, changed code, critical component, or justified combination>`
- Threshold rationale: `<baseline, risk, critical behavior, test maturity, and missed-defect cost>`

## Measurement context

- Source revision and build: `<revision and relevant build details>`
- Test command and selected tests: `<consuming project's verified invocation and test scope>`
- Tool and version: `<coverage tool and version>`
- Configuration: `<path, revision, or digest>`
- Environment and instrumentation: `<relevant platform and settings>`
- Included source inventory: `<paths or generated inventory reference>`
- Excluded paths and reasons: `<each exclusion and its effect>`
- Baseline or comparison revision: `<comparison point and material differences>`
- Report reference: `<fresh report artifact>`

## Results and policy

| Measure | Result and denominator | Project threshold | Outcome |
|---|---|---|---|
| Line | `<count / denominator and percent>` | `<configured value and scope>` | `<PASS, FAIL, NOT RUN, or project term>` |
| Branch | `<count / denominator, tool definition, and percent>` | `<configured value and scope>` | `<PASS, FAIL, NOT RUN, or project term>` |
| Mutation, if used | `<tool formula, raw categories, numerator, denominator, and percent>` | `<configured value and scope>` | `<PASS, FAIL, NOT RUN, or project term>` |

## Limitations and action

- Missing, stale, partial, or invalid evidence: `<state what was not measured or why it is unreliable>`
- Interpretation limits: `<assertion quality, tool behavior, scope, and known uncertainty>`
- Gate decision and rationale: `<what the result supports and does not support>`
- Follow-up: `<owner and behavior-focused next action>`
- Exception, if any: `<reason, affected scope, owner or reviewer, evidence, residual risk, reconsideration event>`
- Separate release or safety decision: `<project's decision and evidence reference>`
