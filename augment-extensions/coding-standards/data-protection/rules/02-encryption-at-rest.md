# Encryption at Rest

Use this rule when classified data persists on storage or in a system that may retain data after a process exits. Encryption at rest reduces exposure from some storage and media threats. It does not prevent an authorized application, compromised workload, or reader with access to usable keys from seeing plaintext.

## Inventory the actual storage surfaces

Include every location that can persist content or metadata:

- Primary databases, replicas, transaction logs, search indexes, and materialized views.
- Object stores, file shares, local files, uploaded content, and generated exports.
- Backups, snapshots, archives, disaster-recovery copies, and retained object versions.
- Caches, queues, retry stores, and dead-letter queues.
- Temporary files, local development stores, container volumes, swap, and crash dumps where the operating environment can retain them.
- Logs and observability stores that may capture payloads or identifiers.

For each surface, record its classification, readers, location, retention, encryption boundary, key owner, and recovery path. Do not assume a cache or temporary directory is transient until its lifecycle is verified.

## Select a suitable existing protection boundary

- Use a supported platform or maintained cryptographic library that fits the threat model and project policy. Do not create a cipher, file format, key wrapping scheme, or cryptographic protocol.
- Decide whether platform or service-managed encryption meets the access, separation, audit, and recovery needs. Use application-level encryption only when the threat model calls for an additional boundary, and only with a reviewed key lifecycle.
- Consider whether application encryption affects search, indexing, deduplication, validation, performance, and recovery. These tradeoffs do not justify exposing plaintext without review.
- Protect associated data, metadata, and identifiers when they reveal sensitive relationships even if the main payload is encrypted.
- Reuse the project's existing approved storage and key integrations. Do not add a new vendor or dependency just to satisfy a generic rule.

## Verify coverage rather than assuming it

Inspect the real resource configuration and current provider documentation. Verify which resource, region, object version, database log, replica, cache, queue, backup, and temporary path is covered. Confirm where encryption terminates and who can request decryption. Check defaults and explicit overrides rather than relying on a provider or framework name.

Tests and review evidence can include effective resource settings, policy checks, configuration output, provider audit events, and a controlled restore or read test in a disposable environment. Record the evidence date and uncovered locations. A setting being present in source is not proof that the deployed resource uses it.

## Keep copies and development data in scope

Apply the classification and access rules from [classification and handling](01-classification-and-handling.md) to backups, replicas, exports, queue payloads, logs, and tests. Confirm that copying a resource preserves the encryption and key policy expected for its new destination. Use synthetic development data; if a project permits other data, require an approved protected environment and a cleanup path.

## Common failure modes

- A database is encrypted but a plaintext export, replica, cache, or backup is not.
- A storage service protects the media while an application log writes the original value elsewhere.
- The key is stored beside the ciphertext, or the running workload exposes plaintext to broader identities than intended.
- Enabling encryption is treated as an authorization check. It is not.
- A required key is deleted or disabled without checking backups and recovery dependencies.

Reviewers should identify the storage threat addressed, inspect the effective configuration for each copy, verify key access, and record any residual plaintext paths. For key lifecycle, use [key management](04-key-management.md).
