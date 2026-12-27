# Approval, Recovery, and Post-Release Checks

## Require an Authorized Decision

Before creating a tag, publishing an artifact, or deploying, require the approval gate named by the consuming project. Use its protected branch, environment, code-owner, and release-owner policies. An agent may prepare evidence and a proposed decision, but it cannot supply missing owner approval or authorize its own change.

Keep credentials in the CI secret store or the project's approved secret manager. Grant only the access needed for the specific job. Do not place secrets or private values in prompts, logs, source files, manifests, exported rules, release notes, artifacts, or screenshots. Redact diagnostic output before sharing it.

## Make Retries and Cancellation Safe

Before retrying an interrupted operation, determine what it changed. Inspect the candidate commit, tag, release record, registry version, and deployment state using the project's supported read-only checks. A failed client command can leave an external write completed.

- Prefer an idempotent retry supported by the project workflow.
- Do not delete, move, or replace an existing tag or published version to make a retry pass.
- Stop on conflicting artifacts, versions, digests, or approvals.
- After cancellation, confirm which steps completed before resuming.
- Never infer that a dry run prevented side effects unless the exact command documents that guarantee.

## Choose Recovery From Evidence

For a failed gate, keep the candidate blocked, fix the underlying change, and run the required checks again on the new candidate. For an incorrect artifact or partial publication, follow the repository's incident and package recovery policy. Decide with the owner whether consumers need a rollback, a yanked or revoked artifact where supported, or a forward fix. Do not make an external rollback decision from an AI summary alone.

## Verify Each Post-Release State

After an approved operation, record separately:

1. The tag or release points to the validated commit and contains the expected assets.
2. Each registry reports the intended package and version, if publication was requested.
3. Each deployment target reports the intended release and passes its documented health checks, if deployment was requested.
4. Monitoring, support, and rollback owners know about unresolved risks.

Use an explicit status record:

```text
Candidate: <exact validated commit or artifact digest>
Approval: <authorized record or pending>
Tag or repository release: <not started or verified>
Registry publication: <not started or verified>
Deployment: <not started or verified>
```

If an operation was not requested or its result could not be checked, state that it remains unverified. Keep local, CI, repository, registry, and deployment evidence separate.

## Related Guidance

Use `workflows/cross-platform` for Augx export and mirror mechanics. Use the consuming project's `coding-standards/<language>` guidance for code review and language-specific checks. This module stays independently usable; these relationships do not imply required installation dependencies.
