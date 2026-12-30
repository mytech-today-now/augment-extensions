# Data Classification and Handling

Use this rule when code collects, reads, transforms, stores, transmits, exports, tests, or deletes data. Classification should drive the control decisions in the other rules.

## Use the consuming project's policy

- Before changing a data flow, identify the data elements, purpose, owner, users, systems, processors, trust boundaries, and expected lifetime.
- Apply the consuming project's approved classification labels, privacy rules, access policy, retention schedule, and residency requirements. This module does not define those policies.
- If no classification or owner is available, document the data attributes and likely impact, minimize the change, and ask the responsible project owner to decide before handling real data. Do not promote an illustrative label into company policy.
- Record the control decision and the evidence a reviewer can inspect. A label alone is not an access check or protection mechanism.

For each data type, consider whether it directly identifies a person or system, can be linked to another dataset, exposes account or operational secrets, reveals sensitive behavior, or is protected by a contract or internal policy. Classification may depend on purpose and combinations of fields, not just a field name.

## Minimize collection and use

- Collect only fields required for a stated feature or operation. Prefer explicit allowlists over copying full request, response, or database objects.
- Avoid duplicating values when a reference or narrowly scoped token meets the need. Avoid making a new export or debug copy for convenience.
- Set a purpose and retention period before collection. Remove fields when their purpose ends, subject to the project's retention and hold process.
- Keep authorization separate from classification. Every read, write, export, and administrative operation must still use the project's access controls.

## Reassess every derived or copied form

- Treat replicas, backups, snapshots, caches, indexes, queues, dead-letter queues, temporary files, analytics, logs, traces, crash reports, exports, and test fixtures as data stores with their own readers, keys, and retention.
- A transformation does not automatically reduce sensitivity. Aggregated, masked, hashed, or tokenized data may remain linkable or re-identifiable. Keep the original restrictions unless the project owner approves and records a reason to reduce them.
- When data from multiple sources is joined, assess the combined result. A low-sensitivity field can become sensitive when joined with identifiers or detailed events.
- For derived data, record which source classes and purposes flow into it, whether it can be reversed or linked, and when it expires.

## Apply controls at trust boundaries

At each boundary, verify the receiver, purpose, authorization, minimization, transport, storage, and onward-sharing behavior. Document plaintext exposure at proxies, service meshes, workers, observability collectors, and external processors. Encryption on one hop does not establish protection on every later hop.

## Use safe development and test data

- Prefer generated values designed for the test. Mark sample identifiers and endpoints as fictional.
- Do not copy production data into a developer workstation, test fixture, support bundle, screenshot, or issue. If a project explicitly approves a sanitized sample, apply the same access, storage, and cleanup review as other copies and validate that direct and indirect identifiers are removed.
- Use separate development and test credentials and keys. Never use a production key to make test fixtures work.
- Include cases that check data minimization, access decisions, logging exclusions, and deletion of derived copies when those behaviors are part of the change.

## Review evidence

Ask the author to show the data flow, chosen project classification, field allowlist, access boundary, storage and transport settings, copy inventory, retention decision, and cleanup behavior. Record unknowns as unknowns. Do not claim protection from a label, a diagram, or this module alone.
