# Control Verification and Review

Verify the claim the project needs to make. Separate design intent from observed behavior, test only within approved scope, and record evidence limits. A configuration file or provider statement may support a design review but does not alone prove runtime behavior or coverage of every copy.

## Define an evidence check

Before testing, record:

1. the control and expected behavior;
2. the system, data path, identities, and time window in scope;
3. the check method and the person authorized to perform it;
4. evidence to retain and its approved storage location;
5. what outcome counts as pass, partial, fail, or not verified.

Use the least sensitive test data that can establish the behavior. Negative tests should check a denied or out-of-scope access path where authorized. Do not probe production or provider systems without the required approval.

## Match evidence to the control

Select checks appropriate to the design, for example:

- inspect effective configuration and identity assignments, then test permitted and denied access;
- review key ownership and protected transport or storage boundaries, including intermediaries;
- check that logs, traces, and crash reports exclude unnecessary values using synthetic markers;
- verify retention triggers and deletion results across primary stores, exports, caches, and replicas;
- review backup scope, recovery behavior, and the limits of deletion from backups;
- review provider evidence for the specific service, tenant, data path, retention, and support boundary;
- verify tenant separation and retrieval constraints when multi-tenant or AI features exist.

Do not use screenshots of a planned setting, a control name, a policy document, or a successful request response as sole proof of actual behavior when the claim requires an operational test. Record the evidence source and test conditions.

## State the result narrowly

For every check, record the date, scope, expected behavior, observed result, evidence reference, reviewer, and known limits. Label the result using local terms or the distinctions in the index: confirmed, partial, not verified, failed, or exception. If evidence is missing, stale, inaccessible, or out of scope, say so. Do not turn an untested assumption into a passing result.

For a failed or unverifiable control, record affected data paths, containment or interim handling authorized by the owner, the decision needed, and the follow-up owner. Escalate material gaps. Do not imply compliance from a set of successful checks.

## Reassess after change

Reopen the review when purpose, data, source, provider, model, recipient, trust boundary, storage, access, retention, deletion, or policy changes; when a check fails; or after a suspected leak. Set periodic review timing through the organization’s owner, not through a universal interval in this module.
