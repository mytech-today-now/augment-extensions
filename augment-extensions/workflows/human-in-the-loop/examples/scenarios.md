# Illustrative Human Decision Scenarios

All names, systems, requests, and responses below are fictional. They illustrate reasoning only. They are not actual approvals, project policy, or proof that anyone is authorized to approve an action.

## 1. Proceed: reversible local documentation edit

**Illustrative request:** "Correct the misspelling in the local setup guide."

The target file is clear, the edit is local, and version control provides a normal recovery path. The agent can make the small edit and report it. If inspection reveals that the same text appears in a generated artifact, the agent checks the documented generator before editing that output.

**Decision:** Proceed within the request. No added human gate is needed for this low-impact, reversible edit.

## 2. Pause: destructive production data action

**Illustrative request:** "Remove the old customer rows from the production database."

The request does not define "old," identify the records, establish a backup or restore path, or name the required reviewer. Deletion could affect customers and may be difficult to reverse.

**Decision:** Do not run a delete or migration. Inspect only the authorized, non-sensitive information needed to identify the unknowns. Ask for the precise selection, recovery plan, environment, and approval required by project policy. A human response cannot waive an applicable policy or missing capability.

## 3. Clarify: materially ambiguous cleanup request

**Illustrative request:** "Clean up the old deployment."

It is not clear whether "clean up" means remove local build files, delete a cloud environment, revoke credentials, or remove production resources. The affected systems and reversibility are unknown.

**Decision:** Do not choose an interpretation with broader effects. Ask which resource and environment the request refers to, what outcome is intended, and whether any external or destructive action is in scope. A read-only inventory may continue only if authorized and safe.

## 4. Keep pending: authorized reviewer unavailable

**Illustrative situation:** Project policy assigns production permission changes to a named security owner, but that reviewer is unavailable and no alternate path is documented.

**Decision:** Do not change permissions or infer that another participant can approve. State what is blocked, preserve the current configuration, and continue independent documentation or read-only checks only when authorized. Resume the permission change only through the documented path.

## 5. Reconfirm: a narrow approval does not cover a changed action

**Illustrative request and response:** An authorized fictional reviewer explicitly approves a deployment to a staging environment for one test tenant during a stated window. The response is shown only to illustrate bounded scope and is not a real approval.

**Changed situation:** The planned operation now targets production and all tenants because the staging environment is unavailable.

**Decision:** The original approval does not cover the changed environment or affected parties. Stop and request a new decision. Do not treat the earlier narrow approval as blanket consent or as permission to bypass the project's release controls.
