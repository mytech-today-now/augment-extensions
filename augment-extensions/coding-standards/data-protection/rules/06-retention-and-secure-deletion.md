# Retention and Secure Deletion

Use this rule when data expires, a user requests deletion, a system is retired, or media leaves an approved boundary. Deletion affects availability, backups, audits, downstream processors, and possible retention holds.

## Define retention before implementing deletion

- Use the consuming project's approved retention schedule, owner, and hold process. This module does not provide legal advice or set a retention period.
- Identify active rows and objects, versions, replicas, indexes, caches, queues, dead-letter queues, derived exports, logs, traces, analytics, local files, test data, and downstream copies.
- Record how long each copy persists, who can restore it, and how expiry is verified. A delete action on the primary database does not remove independent copies.
- Define how restore and replay processes avoid resurrecting data whose deletion or retention window has already taken effect.
- Keep only the minimal deletion evidence needed to establish processing state. Do not copy the deleted payload into an audit trail.

## Implement an observable deletion workflow

Make the operation authorized, scoped, idempotent, and safe to retry. Track copy-specific results and expected expiry. Propagate deletion to controlled downstream stores and processors when the project requires it. If a copy cannot be removed immediately, record the reason, access restriction, remaining retention window, and owner for follow-up.

Handle legal or organizational holds through the designated process before deleting covered data. Do not silently bypass a hold or extend ordinary retention indefinitely because a delete workflow is incomplete.

## Describe deletion claims accurately

- Application-level deletion may remove an object from normal application reads while residual data remains in logs, backups, snapshots, replicas, media, or provider recovery systems.
- Expiration from active storage is different from removal from backup media. Document backup schedules, expiry, restoration behavior, and provider limits.
- A successful API response shows that an operation was accepted or completed at that API boundary. It does not prove physical sanitization across all media and copies.
- Media sanitization must be selected and verified for the actual device or storage technology and sensitivity. Follow current [NIST SP 800-88 Revision 2](../sources.md#key-lifecycle-and-media-sanitization) and applicable provider evidence.

## Use cryptographic erase only when the design supports it

Cryptographic erase may be relevant when every target copy is encrypted under key material that can be destroyed, and the system can verify that no usable key version, wrapped key, escrow, recovery copy, export, plaintext copy, or alternate path remains. Confirm the technique is supported for the actual storage and media, and assess the result under the project's threat model and sanitization procedure.

Deleting one key alias, rotating a key, deleting a database row, or requesting provider deletion is not by itself evidence of cryptographic erase. Key destruction can also make data that must be retained or restored inaccessible. Have the data owner and key owner review the operation and recovery dependencies before irreversible key action.

## Review evidence and exceptions

Verify the requested scope, affected copy inventory, hold decision, deletion events or provider acknowledgments, backup expiry, restore behavior, and outstanding exceptions. Keep evidence free of the deleted content and secrets. Report what was confirmed, what remains under retention, and what could not be verified. Never describe data as irrecoverably erased without appropriate evidence.
