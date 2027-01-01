# Ownership and Classification

Establish who may decide and what information is in scope before selecting safeguards. Apply the consuming organization's current policy and classification scheme. This rule does not create a scheme or decide legal status.

## Assign accountable roles

Identify the role that approves each of the following, using the organization's actual governance:

- purpose and permitted use;
- classification and required handling;
- technical architecture and data-path description;
- control operation and access decisions;
- evidence review and residual-risk acceptance;
- security or privacy escalation and incident coordination.

One person may hold more than one role in a small project. Record where independent review is still required. If no authorized owner can be identified, stop unsupported new collection or sharing where the project can do so safely, document the missing assignment, and seek a decision through the established route.

## Define the data set without copying it

Describe information by category and function, not by pasting records. Consider:

- people or entities the information is about, when known and relevant;
- source, collection point, purpose, and expected use;
- identifiers, free text, sensitive fields, and combinations that can make information identifiable;
- transformations, inferences, scores, labels, and other derived information;
- recipients, third parties, and each trust boundary;
- access roles, retention trigger, deletion path, and required records.

Include both direct and indirect identifiers and combinations that change sensitivity. A pseudonym, token, hash, summary, embedding, or aggregate is not automatically anonymous or safe for every purpose. Ask the accountable owner to assess it under local policy and context.

## Apply the approved scheme

1. Find the current policy version, classification labels, and handling requirements approved for this organization.
2. Check the actual use, likely combinations, access, recipients, and consequences of disclosure or misuse.
3. Assign the appropriate local label and cite the decision owner or approved record.
4. Translate the label into the handling requirements that apply to each data path and copy.
5. Mark any uncertainty, mixed classification, or unclassified field for an authorized decision.

If the scheme or owner is unavailable, do not invent a level or infer that data is public. Record the gap, limit exposure to the extent an authorized operator can safely do so, and ask the responsible authority to decide before relying on a classification-dependent control.

## Capture scope boundaries

Record the project and systems included, excluded stores, known third parties, and assumptions. A review of one database does not cover exports, logs, analytics, backups, local caches, or provider retention unless they are explicitly in scope and evidenced.

The result of this step is an owner-approved purpose, an identified classification decision or open gap, and a bounded inventory that later rules can map and verify.
