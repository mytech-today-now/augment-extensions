# Secrets Hygiene Rules Index

Use this sequence to manage credentials from ownership and inventory through recurring checks, response, cleanup, and verification. Adapt role names, state labels, record fields, and decision authority to the consuming organization's approved process.

## Lifecycle

1. [Scope, owners, and inventory](01-scope-owners-inventory.md). Establish what credential types and locations are in scope, who owns them, which sources are authorized, and what local policy applies.
2. [Continuous detection and prevention](02-continuous-detection-prevention.md). Combine configured checks across development, repository, CI, periodic, build, and deployment paths. Keep findings and exceptions safe and traceable.
3. [Triage and exposure response](03-triage-exposure-response.md). Distinguish suspected from confirmed exposure, treat a possibly live value as compromised pending assessment, and use the local incident route.
4. [Containment, revocation, and rotation](04-containment-revocation-rotation.md). Assign an authorized owner, coordinate dependent services, and verify both replacement behavior and old credential invalidation.
5. [Elimination, storage, and history](05-elimination-storage-history.md). Remove inappropriate copies, use approved scoped delivery, and follow authorized procedures for history and other retained copies.
6. [Verification and recurrence prevention](06-verification-recurrence.md). State the checked scope, keep exceptions owned, and assign measurable prevention work.
7. [Records and reporting](07-records-and-reporting.md). Preserve useful metadata and evidence references without storing credential values.

```text
scope -> detect -> triage -> contain and rotate -> remove copies
-> verify -> prevent recurrence -> report and review
```

This is a navigation aid, not an automated state machine, severity model, scanner, or response deadline. A team's state label does not establish that an action or verification succeeded.

## Roles

- Credential or service owners identify use, scope, dependencies, and approved controls.
- Security or incident responders coordinate assessment and escalation under local procedure.
- Authorized operators make changes they are permitted to make and record scope and outcome.
- Independent reviewers validate actions where local policy requires them.

One person may hold more than one role if local rules permit. This guide grants no access or authority.

## Principles throughout

- Use only documented, authorized sources and methods. Do not scan unrelated repositories, user data, remote systems, or secret stores.
- Keep candidate values out of logs, tickets, reports, examples, screenshots, chat, and AI prompts.
- Treat a potentially live candidate as compromised until assessed through the approved process.
- Do not delay authorized containment while waiting for Git history cleanup.
- Report what was checked, what evidence supports the conclusion, and what remains unknown.
- This module is static guidance. Augx does not detect, revoke, rotate, or verify credentials.
