# Verification and Recurrence Prevention

Verification is a scoped evidence check. State what was examined, how, when, by whom, with what result, and what remained outside scope.

## Verify the response

Confirm through an authorized method that the old credential is invalid or disabled. Check that the replacement works only for its intended service, environment, identity, and permissions. Verify known dependent services have moved to the replacement. If any check failed, was skipped, or could not be performed safely, record it and keep the relevant work open under local process.

Avoid exposing values in test commands, test names, output, logs, screenshots, or reports. Use protected evidence pointers and non-disclosing outcomes. Do not infer invalidation from deployment, removal from source, or absence of a recent use event.

## Verify coverage and removal

Recheck the repository paths, branches, history, build inputs, artifacts, logs, deployment surfaces, and other copies that were relevant and authorized. Record which sources were covered and which were not. A current-tree scan does not establish history coverage; repository scanning does not establish artifact or provider coverage.

Confirm that the configured local, pre-commit, CI, periodic, and artifact checks cover the paths they are expected to cover and that findings reach an owner. A passing result applies to the recorded configuration and run, not to every credential or system.

## Prevent recurrence

Assign owners to add missing paths or artifacts, improve safe secret delivery, tighten credential scope, reduce lifetime where supported, and update response or review guidance. Define an observable completion check, accountable owner, and review condition. Do not create a broad permanent scanner exclusion to silence a difficult finding.

For each exception or baseline, record the narrow scope, rationale, owner, required approval, compensating check, and review point under local policy. Reassess it when ownership, paths, scanner rules, services, or exposure changes. Close follow-up only when its evidence supports the local decision.

## Verification checklist

1. Confirm old credential invalidation and replacement behavior within the intended scope.
2. Recheck the authorized repository paths, relevant history, build inputs, and artifacts.
3. Confirm configured checks cover those paths and findings reach an owner.
4. List unchecked sources, failed checks, exceptions, and evidence limits.
5. Assign each recurrence-prevention item an owner and observable completion check.

Synthetic verification summary only. These values do not describe a real check:

```yaml
old_credential: not_run
replacement: not_run
repository_scope: demo-only
deployment_artifact: not_checked
coverage_claim: limited_to_recorded_scope
```
