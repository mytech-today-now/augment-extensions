# Validation and Implementation Evidence

## Plan validation before a change

Use a method authorized for the environment and proportionate to the change. Options can include design and configuration review, policy-as-code checks, synthetic fixtures, and staged validation through the consuming project's approved process. This module does not run live checks or grant permission to scan, probe, capture traffic, or test connectivity.

For any proposed validation, record:

- the authorized scope, environment, prerequisites, method, and owner;
- expected allowed and denied behavior for each relevant flow;
- the evidence that would support success, failure, or an inconclusive result;
- service identity and authorization checks separate from path reachability;
- failure handling, rollback or recovery steps, and the responsible owner;
- data handling limits and the residual uncertainty after the check.

## Use synthetic checks carefully

Policy tests can verify that a stated fixture matches intended decisions. Include both expected allow and deny cases, boundary cases, exceptions, and relevant order or overlap behavior. Use fictional identifiers and harmless values.

Record what the fixture represents and what it omits. A unit test, static configuration review, staged simulation, or policy compilation result is evidence about that specific artifact and scope, not proof of production routing, enforcement, service authentication, or authorization.

## Report results without overclaiming

Keep passed, failed, skipped, unavailable, stale, and inconclusive evidence distinct. Record exact artifact or change identity, source, date, reviewer, and limitations as local policy allows. If a required outcome cannot be established safely, stop that validation path and escalate rather than bypassing a control or claiming success.

Only authorized people may conduct any live validation under the consuming project's explicit scope and change process. This guidance does not perform such activity.
