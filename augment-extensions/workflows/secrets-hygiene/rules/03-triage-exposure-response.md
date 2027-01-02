# Triage and Exposure Response

Handle a candidate as sensitive evidence from the first notification. Keep findings, investigation notes, and response decisions free of the candidate credential value.

## Separate suspicion from confirmation

Record the finding source, observation time, safe location, credential type if known, affected repository or service, environment, potential owner, and what is unknown. Distinguish an unassessed candidate, a likely credential, confirmed exposure, a documented synthetic placeholder, and a justified false positive using the consuming organization's terms.

If the candidate may be live, treat it as compromised until the authorized process assesses it. Do not assume it is harmless because a scanner could be wrong, the file is private, the commit is old, the candidate has not visibly been used, or another copy was removed.

## Protect and correlate evidence

Use a narrow path, protected evidence pointer, scanner finding identifier, or other approved reference. Do not paste values into issues, logs, terminal output, screenshots, email, reports, chat, or AI prompts. Avoid copying full scan output or repositories when a small protected reference supports the decision. Follow local access and retention rules.

Preserve only the minimum safe evidence needed to assess and explain the decision. Keep sensitive source material in an approved protected system and use a safe reference in general records.

Correlate duplicates without exposing the value. Record why a finding is suspected, confirmed, synthetic, or false positive and which authority reviewed it. Keep observation, inference, and unknown facts distinct. If a safe assessment is not possible, state the uncertainty and escalate it.

## Escalate and contain through local authority

Follow the organization's security or incident process. Identify the coordinator, credential owner, affected service owner, authorized operator, and other responders required by local policy. Determine whether exposure may still be occurring, what systems and environments could use the credential, and whether downstream logs, builds, artifacts, or copies are involved.

An authorized operator should use an available proportionate containment path when local procedure and evidence warrant it. Do not delay containment to finish a report, prove every affected copy, or rewrite history. Do not take access or destructive actions outside the assigned authority.

## Record a safe outcome

Use a protected evidence reference and record the decision owner, scope, timestamps, actions, escalation, verification, and remaining uncertainty. If the finding is a confirmed synthetic placeholder, document the safe rationale without retaining candidate-like text. See [the record guidance](07-records-and-reporting.md) and [the adaptable template](../examples/credential-exposure-record-template.md).

## Triage steps

1. Assign an owner and response coordinator using the local incident route.
2. Record the safe location, source, observation time, and known service scope.
3. Mark uncertain validity explicitly and treat a potentially live value as compromised.
4. Preserve a protected evidence reference and omit the candidate value.
5. Route authorized containment without waiting for a history rewrite.

Synthetic triage record. The placeholder is nonfunctional and no candidate value is stored:

```yaml
status: suspected
credential_type: service API token
credential_value: EXAMPLE_ONLY_NOT_A_SECRET
evidence: protected-reference
owner: EXAMPLE_TEAM
```
