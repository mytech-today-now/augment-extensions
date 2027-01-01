# Eradicate the Confirmed Cause

## Stage 5: Remove or neutralize the cause

Eradication follows containment and impact assessment when evidence is sufficient to choose an approved corrective action. Identify the confirmed cause, how it entered or persisted, which affected assets remain in scope, and what evidence supports that conclusion. Keep alternatives and unresolved questions visible.

Depending on the verified cause, approved action may involve:

- Rotating an exposed credential or removing unauthorized access.
- Patching or replacing an affected component.
- Removing malicious or unsafe configuration.
- Rebuilding an affected asset from a trusted source.
- Correcting an integration boundary or removing a poisoned or untrusted data input.

These are conditional examples. Confirm authority, scope, dependencies, and available controls with the responsible owners before acting.

Check for persistence or related exposure across affected identities, permissions, systems, copies, integrations, scheduled work, and downstream processes. Do not assume that one credential change, file deletion, patch, or rebuild removes every path.

Before acting, preserve evidence required by local policy and record the approval, evidence basis, action owner, time, and scope. If the cause is not sufficiently understood or an action may destroy needed evidence, escalate to the authorized incident owner and relevant specialists before proceeding.

After acting, record the outcome and side effects. Check whether related persistence or exposure remains, and update the response record with any new uncertainty.

Eradication does not itself authorize recovery. Use the recovery checks in the next stage and follow local approval rules before restoring access or resuming automation.
