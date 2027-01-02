# Adaptable Credential Exposure Record

This optional template is not an Augx schema or mandatory ticket format. Map useful fields to the consuming organization's approved incident or security record. Do not add a field that stores the candidate credential value, a reversible encoding, or unnecessary sensitive evidence.

## Safe metadata

- **Local record reference:** `<approved local reference>`
- **Credential type:** `<type only, such as service API token>`
- **Affected repository or service:** `<approved name or safe reference>`
- **Location:** `<path, artifact, or protected evidence pointer>`
- **Environment and trust boundary:** `<known scope; state unknowns>`
- **Owner and response coordinator:** `<accountable roles or escalation route>`
- **Finding source and observed time:** `<approved source and timestamp>`
- **Exposure status:** `<suspected, confirmed, false positive, or locally defined state>`
- **Credential value:** `OMITTED`

## Decision and response

- **Assessment:** `<facts, uncertainty, and safe rationale without candidate text>`
- **Containment decision and authority:** `<decision, owner, scope, and timestamp>`
- **Rotation or revocation status:** `<action owner and status; do not record new values>`
- **Dependent services and rollout:** `<safe service references and validation result>`
- **Removal scope:** `<source, history, copies, artifacts, and gaps reviewed>`
- **Old credential invalidation evidence:** `<protected evidence pointer and result>`
- **Replacement validation evidence:** `<intended scope, method, result, and limits>`
- **Scanner or gate coverage:** `<configured paths and known omissions>`
- **Follow-up owner and review condition:** `<work item reference and trigger>`
- **Access and retention:** `<applicable local controls>`

Use a protected evidence reference when an authorized reviewer needs sensitive source material. Do not paste that material into this record. Mark facts, estimates, and unknowns separately, and do not describe an unchecked location as clean.
