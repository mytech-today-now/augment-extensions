# Remediation, Retesting, and Closure

## Assign a disposition

For each accepted finding, record the organization's chosen disposition, an accountable work owner, dependencies, decision rationale, and review point in its approved tracker. Possible outcomes may include remediation, a compensating measure, further validation, blocked work, or a separately approved temporary risk acceptance. Use the organization's actual status names and decision roles.

Keep risk acceptance separate from remediation. It does not mean the condition was fixed. Record its local rationale, approver, safeguards, review or expiration point, and removal plan only as required by the responsible organization's process. Do not invent universal approval or expiry rules.

## Change safely

Plan fixes and compensating measures with affected owners and follow applicable change-management, testing, communications, and recovery processes. Consider dependencies, service impact, rollback or restoration, and how the correction will be observed. Record blockers and escalate them through local channels. An assessment report does not authorize a production change.

## Authorize and perform a bounded retest

Define the retest question and scope before retest activity. Identify the finding, asset, environment, correction or compensating measure, permitted validation method, time window, test identity, impact limits, evidence handling, communications, and stop conditions. Obtain the authorization required by the organization for that activity. Do not assume the original assessment approval automatically covers later testing or changed targets.

Collect the least intrusive evidence needed to check the specific correction. Record the tester, time and timezone, asset and environment, method category, evidence reference, result, confidence, and limitations. Do not extend the retest into unrelated paths or use a fix verification as permission for broader testing.

Use outcome labels that match local process. Clearly distinguish corrected within the retest scope, partially corrected, not corrected, unable to retest, and unresolved. A successful check of one condition does not prove the entire service secure. Note any remaining uncertainty or coverage limit and determine locally whether further work or reassessment is warranted.

## Close and learn

Close a finding only when the organization's designated decision process and available evidence support closure. Preserve the closure rationale, evidence reference, residual uncertainty, and retest limitations. Keep unresolved, blocked, accepted, and verified outcomes distinguishable. Reopen or reassess when new evidence, a changed environment, a failed correction, or a changed risk decision warrants it under local process.

At closeout, review whether the objectives and scope were useful, authority and ownership were clear, coordination and safety worked, evidence was sufficient and minimized, coverage limits were understood, reports reached the right audience, and remediation followed through. Record practical improvements without claiming that the assessment proved the system secure.

Use the local record to check that closure identifies:

1. The decision and evidence that support the disposition.
2. The part of the asset and correction covered by retesting.
3. Residual uncertainty and any untested paths.
4. Follow-up work or reassessment triggers, when locally selected.
