# Key Management

Use this rule whenever software creates, stores, uses, rotates, backs up, recovers, revokes, or deletes cryptographic keys. Key lifecycle decisions control both confidentiality and data availability.

## Establish ownership and key purpose

For each key, record its purpose, owner, environment, allowed operations, authorized workload identities, rotation policy, recovery dependency, and retirement path. Separate development, test, and production keys. Do not reuse a key for unrelated purposes or tenants unless a reviewed design requires it.

## Generate and protect keys

- Generate key material using an approved platform key service or a maintained cryptographic library with a cryptographically secure random source. Do not invent key-generation formats or derive keys from predictable identifiers.
- Keep keys separate from the data and configuration they protect. Prefer the consuming project's approved key-management service, hardware-backed facility, or secret-management system when it meets the threat model and availability needs.
- Grant only the identities and operations required. Separate key administration from routine application access where appropriate, and review key grants as code and personnel change.
- Never hard-code keys or place them in source, container images, committed configuration, command arguments, sample files, prompts, logs, traces, metrics, crash reports, or support bundles.
- Environment variables are delivery mechanisms, not automatically secure storage. Use only a project-approved injection path and protect process inspection, diagnostics, deployment records, and crash output.
- Do not log raw key material, wrapping keys, plaintext secrets, recovery phrases, or full secret-service responses. Log a safe key identifier and operation outcome only when useful.

## Design rotation and data recovery together

- Track key versions and the data protected by each version. Rotation may change which key encrypts new data without re-encrypting existing data; document and test the selected approach.
- Ensure clients can read old protected data for the approved transition window, then re-encrypt or retire it according to the data's retention and deletion policy.
- Define backup and recovery for keys and wrapped data. Test restoration in an isolated environment. A backup that restores ciphertext without a usable authorized key is not a complete recovery plan.
- Define revocation and emergency access behavior before a key is needed. Key deletion or disabling can make retained data unavailable, including records subject to a hold.
- Protect key service configuration and restore procedures with access controls at least as strong as the protected data requires.

## Respond to compromise

If a key may be exposed, treat the key and protected data as potentially compromised. Follow the project's incident process, restrict or revoke affected access, identify key versions and all dependent copies, issue replacement key material through the approved service, and re-encrypt or invalidate data when required by the threat analysis. Preserve only necessary evidence under the incident procedure. Do not claim that rotation alone invalidates data already decrypted or copied.

## Avoid common lifecycle failures

- Losing the only key copy can make data permanently unavailable.
- Keeping all recoverable key versions forever can defeat a deletion plan.
- Replacing a key without migrating or preserving access to existing ciphertext can cause an outage.
- A key alias or secret name is not key material, but its access policy and metadata can still be sensitive.
- Customer-managed keys are not automatically safer than service-managed keys; assess isolation, audit, operation, and recovery requirements.

NIST SP 800-57 Part 1 provides general key-management guidance. See [sources.md](../sources.md#key-lifecycle-and-media-sanitization). This module does not prescribe a provider, key hierarchy, or rotation interval.
