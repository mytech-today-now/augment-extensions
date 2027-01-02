# Remediate and Verify

Remediation may affect access, availability, data, dependencies, and incident evidence. The guidance here is planning support only. Obtain explicit authorization and follow the consuming project's change controls before changing a real cloud environment.

## Plan a controlled change

Before implementation, record the finding, intended secure state, affected resources and principals, owner, approver, dependencies, timing, and success evidence. Check whether the change could disrupt workloads, remove needed access, alter evidence, or affect other teams. Estimate blast radius and choose the smallest effective scope.

The plan should state:

1. The authorized operator and approvals, including any required separation of duties.
2. Pre-change evidence, current state, preconditions, dependencies, and rollback point.
3. A staged rollout, starting with a safe non-production or limited scope when appropriate.
4. Tests and checks that demonstrate intended function and security properties.
5. Monitoring, stop conditions, communication, and escalation during rollout.
6. Rollback or recovery steps, their authority, and conditions for using them.
7. Evidence to retain and the owner responsible for final verification.

Do not turn a policy failure into an automatic change unless the consuming organization has explicitly authorized and reviewed that automation. Require a safe test harness, reviewable policy version, limited privileges, bounded scope, observable result, failure handling, approval gate where required, and tested rollback. A "fix" that removes an unexpected permission can break production; validate the resource owner and purpose first.

## Validate the change before broad rollout

Use synthetic fixtures, approved test accounts, or designated non-production resources where suitable. Verify the policy behavior, dependencies, expected access, negative cases, and monitoring before widening scope. Record what the test did not cover. Do not use live credentials or production resources in examples, local tests, or this module's verification.

If tests fail, stop expansion and follow the authorized rollback or recovery plan. Do not suppress a failing check, widen permissions to make a test pass, or claim success from a deployment request alone.

## Verify against the intended resource

After an approved change, use a fresh, authorized observation to check the same resource, configuration property, scope, and policy version. Record the verifier, source, time, result, coverage, and residual limitations. Where feasible, use an independent read-only observation or second source. Do not repeat a destructive operation as a verification step.

Distinguish:

- **Plan complete**: implementation was requested or scheduled.
- **Change reported**: an authorized operator says the change was applied.
- **Observed**: an approved source reports the intended setting after the change.
- **Verified closed**: the evidence covers the finding and the accountable process accepts the residual risk.

Do not close based only on an operator statement, absent alert, empty result, or unexecuted test. If the source cannot confirm the property, keep verification pending and record the gap. If only part of the finding was corrected, track the remainder separately without losing provenance.

## Reopen and reassess

Reopen or create a linked recurrence when the configuration returns, a verification fails, scope changes, an exception expires, or new evidence changes the risk. Preserve the earlier closure record and connect it to the new observation. Record residual risk and any controls that remain necessary.
