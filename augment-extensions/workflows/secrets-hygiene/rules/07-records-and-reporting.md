# Records and Reporting

Create records that support decisions and later verification without creating another copy of the credential. Follow the consuming organization's incident, privacy, access, disclosure, and retention rules.

## Record useful metadata

When relevant and approved, record:

- Credential type, safe identifier, and affected repository, service, path, artifact, or environment.
- Finding source, observation time, assessor, owner, response coordinator, and current state.
- Known scope, trust boundaries, dependencies, assessment facts, and unresolved questions.
- Containment, revocation, replacement, and cleanup decisions with authorized owners and timestamps.
- Safe references to protected evidence and verification results, including the method and its scope.
- Scanner, gate, baseline, or exclusion coverage and the owner and review condition for follow-up.

The [adaptable record template](../examples/credential-exposure-record-template.md) is optional. Use a safe path or protected evidence pointer instead of copying raw scan output or candidate text.

## Exclude secret material

Do not store the credential value, reversible encoding, recovery phrase, private key, full connection string, authorization header, or an unredacted value-bearing screenshot in a ticket, report, chat, test, example, or general log. Do not paste the value into an AI prompt. If an authorized reviewer needs sensitive source evidence, keep it in an approved protected system and reference it safely.

Avoid unnecessary personal data and broad copies of scan results. Limit record access and retention to the people and periods required by local policy. Record any disclosure or access decision through the approved process.

## Report only verified outcomes

Distinguish suspected, confirmed, false-positive, contained, rotated, invalidated, removed, and verified states according to local terminology. Separate facts from assessments and unknowns. State what was checked, the time and scope, the evidence reference, what failed or was skipped, and which copies were not assessed.

Do not say a repository is clean, every copy was erased, or an environment is secure based only on a scanner pass, a replacement deployment, a source edit, or a history rewrite. Reports describe evidence; they do not replace authorized closure decisions.

Synthetic record fragment. It contains no credential value:

```yaml
credential_type: service API token
affected_location: demo/path
credential_value: OMITTED
response_status: suspected
verification: not_yet_performed
```
