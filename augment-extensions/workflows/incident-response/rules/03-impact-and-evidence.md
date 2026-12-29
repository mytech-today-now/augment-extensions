# Assess Impact and Preserve Evidence

Build an evidence-based view of what may have happened, what was affected, and what is still unknown. Follow the consuming project’s security, privacy, access, retention, and deletion rules.

## Map possible effects

Check the relevant systems and owners for effects on:

- People, teams, users, customers, or decisions that may have relied on the output.
- Data accessed, transformed, disclosed, copied, stored, or deleted.
- Tools, credentials, permissions, files, records, jobs, services, and environments touched.
- Agent output that was sent, published, deployed, copied, persisted, or used as input elsewhere.
- Queues, scheduled jobs, retries, follow-on agents, integrations, and manual actions that may continue the effect.
- Cost, resource use, availability, integrity, safety, and operational work.

Use people who own each system to confirm what its records show. A missing log entry does not prove an action did not occur; document visibility and retention limits.

## Preserve the minimum useful evidence

Preserve only information needed to understand scope, sequence, and decisions. Depending on the case, useful items can include event timestamps and timezone, a run or task reference, the relevant prompt and configuration versions, tool activity, a concise output excerpt, affected object references, and a protected link or hash to the original record.

Do not copy secrets, credentials, access tokens, or unnecessary personal information into notes. Keep sensitive records in their approved access-controlled store and share references only with authorized responders. Apply local retention and deletion requirements, including any preservation hold that qualified owners direct.

Where feasible, retain the original record. If an excerpt, export, hash, redaction, or transformation is needed, document how it was made, when, by whom, and where the original is controlled. Do not alter the source evidence to make it easier to read.

## Separate facts from explanations

Label each important point as:

- **Confirmed fact:** supported by an identified record or owner confirmation.
- **Plausible explanation:** consistent with available evidence but not established.
- **Unknown:** not yet checked, unavailable, or not retained.

Update the labels when new evidence arrives. Avoid writing an early explanation as the cause before checking alternative causes and system context.

```text
evidence reference: protected record link or approved identifier
observed at: event time and timezone, or unknown
source and version: record, agent, prompt, configuration, or tool source
classification: confirmed fact | plausible explanation | unknown
handling: original retained where allowed; excerpt or redaction documented
access and retention: local policy or approved storage location
```

This is a compact worksheet, not an instruction to create a new evidence repository.
