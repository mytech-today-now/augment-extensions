# Retention and Defensible Deletion

Retention must serve an approved purpose and fit applicable legal, contractual, and operational duties. GDPR Article 5(1)(e) addresses storage limitation within its scope; Article 17 includes a right to erasure subject to conditions and exceptions. NIST SP 800-88 Revision 2 concerns media sanitization, not universal application-level deletion. See [retention and deletion sources](../sources.md#retention-and-deletion).

## Set a schedule for each purpose and copy

Use the consuming project's approved retention schedule and decision owner. Define what event starts or ends the period, which data and systems it covers, who can authorize an exception, and how the schedule is reviewed. Do not invent one retention duration for all data or keep information indefinitely because a schedule is missing.

Include primary records, derived data, logs, traces, analytics, exports, caches, queues, dead-letter queues, replicas, snapshots, backups, temporary files, support evidence, and vendor copies. Record which stores can be searched, restored, or independently expired.

## Apply holds through an owned process

Identify the applicable hold or preservation process before deleting affected material. Keep its scope, basis, owner, review date, access boundary, and release condition explicit. Do not broaden a hold to unrelated records or turn a temporary exception into silent indefinite retention. Ask counsel or the authorized records owner to resolve legal questions.

## Plan deletion across lifecycle paths

Specify which system initiates deletion, how authorized downstream systems or processors receive it, what happens to derived data and identifiers, and when copies expire. Account for asynchronous queues, retry behavior, caches, search indexes, replicas, backups, exports, analytics, and restoration or replay. Where deletion cannot be immediate, restrict access, state the remaining lifecycle, assign an owner, and track the exception.

Distinguish removal from normal application use, expiration from a backup, provider-reported deletion, and media sanitization. Do not claim that one API response or primary-store delete has erased all copies. Choose any media-sanitization method for the actual media and sensitivity and use current technical evidence.

## Keep deletion evidence minimal

Record the scope, time, result, affected copy classes, unresolved exceptions, and verification method when needed. Do not retain the deleted payload or recreate it in an audit record. Test expiry and restore behavior with synthetic values, and verify that old backups or replay jobs do not silently reintroduce data past its approved lifecycle.
