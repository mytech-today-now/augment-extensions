# Approved Sources and Transformation

Use a real, sensitive, or derived source only when the data owner and consuming project's policy authorize that source, purpose, target, and handling. If approval is absent, incomplete, or cannot be verified, do not copy, transform, or test with the source.

## Minimize and control the source

Before an approved import, limit records, fields, and access to what the authorized purpose needs. Use project-approved storage and transfer paths. Restrict access by role and duration, protect copies and intermediate outputs, and keep source data out of public fixtures, source control, ordinary logs, screenshots, and unapproved tools. Follow the owner's approved retention and deletion requirements for source material, transformed outputs, backups, and temporary files.

Record enough about the transformation to review it without copying source values into the record: approved purpose and scope, source owner, selected fields, transformation method and version, destination, reviewer, validation performed, and retention or deletion decision. Keep source data, mappings, and re-identification keys separate from test fixtures and restrict them under the approved policy. Do not assume that deleting the original automatically removes copies or derived material.

## Use precise transformation terms

- **Masking** obscures or substitutes values. A mask can preserve patterns or stable values and does not by itself establish anonymity.
- **Redaction** removes or suppresses selected content. Other fields, copies, or stored versions may still identify or reveal information.
- **Pseudonymization** replaces an identifier with a token or alias. A separate key, stable token, or linked source may allow records to be connected to a person.
- **Anonymization** is a claim about whether people can be identified from the resulting data in its context. Removing direct identifiers alone does not establish that claim.

These terms can have project-specific meanings. Follow the consuming project's approved definitions and required review. Do not claim that a dataset is anonymous, irreversible, or legally sufficient because a particular transformation was applied.

## Review residual disclosure risk

Consider direct and indirect identifiers, free text, uncommon attributes, rare combinations, small groups, stable tokens, metadata, linked datasets, and information available to likely users or recipients. Review the transformed data in its intended environment and against the actual access and linkage conditions. A technique that is suitable for one purpose or audience may not be suitable for another.

Validate that the result still supports the approved test purpose and that the transformation did not preserve unexpected sensitive fields or create unsafe inferences. Involve the data owner and any privacy or security reviewer required by local policy. If residual risk cannot be assessed or approved, do not use or share the result as anonymous data; return to synthetic data or seek an explicit decision about allowed handling.
