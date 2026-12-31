# Classification, Identifiability, and Access

Classify information in context. Terms such as personal data, personally identifiable information (PII), sensitive data, and regulated data vary across laws and policies. Consider direct identifiers, combinations, unusual attributes, inferences, and linkable event histories. GDPR defines pseudonymisation separately from anonymisation; UK ICO guidance discusses re-identification and linkability risks in its own legal context. See [identification sources](../sources.md#identification-and-de-identification).

## Choose a classification method with the owner

Apply the consuming project's approved categories and handling rules. If categories do not exist, record the information and likely impact, minimize exposure, and ask the accountable owner to set a classification before expanding use. Do not invent a company policy or assume that one jurisdiction's category names apply everywhere.

Account for context and combinations. A location, timestamp, device identifier, rare event, job title, or free-text field may identify someone alone or when joined with available information. Derived labels and predictions can carry privacy risk even when they contain no original identifier.

## Set access boundaries

For each store and operation, define approved readers, purpose, authorization path, administrative access, and review owner. Prefer role and task boundaries that are narrow enough to prevent casual browsing, while supporting a documented support or safety need. Revoke access when the task or role ends.

Before sharing or using a dataset, distinguish the authority to access it from the authority to use, combine, disclose, or retain it. Record the recipient and permitted purpose. Access control does not make an unnecessary data field necessary.

## Handle identifiers and sensitive values safely

Avoid placing direct identifiers or sensitive values in logs, URLs, metric labels, filenames, support evidence, or unreviewed prompts. Redact at the earliest controlled boundary. Protect the mapping or key for pseudonymous identifiers separately, and limit who can join it back to an identity.

Pseudonymization can reduce risk but does not by itself make information anonymous. Assess likely linkage, singling out, inference, auxiliary data, recipient access, and the ability to reverse the transformation. Removing names or replacing them with a sequence is not sufficient evidence of anonymization.

## Review de-identification claims

Before treating transformed or aggregated information as non-personal, document the expected attacker and recipient, available auxiliary data, linkage and inference risks, intended release, safeguards, and residual risk. Test whether the claimed protection holds for the actual data and context. Reassess when data sources, recipients, technology, or intended use change. Obtain qualified advice where legal classification matters.
